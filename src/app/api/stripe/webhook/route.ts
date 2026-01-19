import { createServiceClient } from '@/lib/supabase/server';
import { constructWebhookEvent } from '@/lib/stripe/client';
import { getPlanByPriceId, isAnnualPriceId } from '@/lib/stripe/plans';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(request: Request) {
    try {
        const body = await request.text();
        const signature = request.headers.get('stripe-signature');

        if (!signature) {
            return NextResponse.json({ error: 'No signature' }, { status: 400 });
        }

        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
        if (!webhookSecret) {
            console.error('STRIPE_WEBHOOK_SECRET not configured');
            return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
        }

        // Verify webhook signature
        let event: Stripe.Event;
        try {
            event = constructWebhookEvent(body, signature, webhookSecret);
        } catch (err) {
            console.error('Webhook signature verification failed:', err);
            return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
        }

        const supabase = await createServiceClient();

        // Handle events
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object as Stripe.Checkout.Session;
                await handleCheckoutComplete(supabase, session);
                break;
            }

            case 'customer.subscription.created':
            case 'customer.subscription.updated': {
                const subscription = event.data.object as Stripe.Subscription;
                await handleSubscriptionUpdate(supabase, subscription);
                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object as Stripe.Subscription;
                await handleSubscriptionCanceled(supabase, subscription);
                break;
            }

            case 'invoice.payment_succeeded': {
                const invoice = event.data.object as Stripe.Invoice;
                if (invoice.billing_reason === 'subscription_cycle') {
                    await handleSubscriptionRenewal(supabase, invoice);
                }
                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error('Webhook error:', error);
        return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
    }
}

async function handleCheckoutComplete(
    supabase: Awaited<ReturnType<typeof createServiceClient>>,
    session: Stripe.Checkout.Session
) {
    const customerId = session.customer as string;
    const subscriptionId = session.subscription as string;

    // Find user by customer ID
    const { data: user } = await supabase
        .from('users')
        .select('id')
        .eq('stripe_customer_id', customerId)
        .single();

    if (!user) {
        console.error('User not found for customer:', customerId);
        return;
    }

    // Update subscription ID
    await supabase
        .from('users')
        .update({ stripe_subscription_id: subscriptionId })
        .eq('id', user.id);
}

async function handleSubscriptionUpdate(
    supabase: Awaited<ReturnType<typeof createServiceClient>>,
    subscription: Stripe.Subscription
) {
    const customerId = subscription.customer as string;
    const priceId = subscription.items.data[0]?.price.id;

    if (!priceId) return;

    // Get plan details
    const plan = getPlanByPriceId(priceId);
    if (!plan) {
        console.error('Plan not found for price:', priceId);
        return;
    }

    // Find user
    const { data: user } = await supabase
        .from('users')
        .select('id, credits_balance')
        .eq('stripe_customer_id', customerId)
        .single();

    if (!user) return;

    // Update user plan and add credits
    const isAnnual = isAnnualPriceId(priceId);
    const credits = isAnnual ? plan.credits * 12 : plan.credits;

    await supabase
        .from('users')
        .update({
            plan: plan.id,
            credits_balance: user.credits_balance + credits,
            stripe_subscription_id: subscription.id,
        })
        .eq('id', user.id);

    // Record transaction
    await supabase.from('transactions').insert({
        user_id: user.id,
        type: 'subscription',
        credits,
        description: `${plan.name} plan ${isAnnual ? 'annual' : 'monthly'} subscription`,
        stripe_payment_intent_id: subscription.latest_invoice as string,
    });
}

async function handleSubscriptionCanceled(
    supabase: Awaited<ReturnType<typeof createServiceClient>>,
    subscription: Stripe.Subscription
) {
    const customerId = subscription.customer as string;

    await supabase
        .from('users')
        .update({
            plan: 'free',
            stripe_subscription_id: null,
        })
        .eq('stripe_customer_id', customerId);
}

async function handleSubscriptionRenewal(
    supabase: Awaited<ReturnType<typeof createServiceClient>>,
    invoice: Stripe.Invoice
) {
    const customerId = invoice.customer as string;
    const lines = invoice.lines.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const priceId = (lines[0] as any)?.price?.id as string | undefined;

    if (!priceId) return;

    const plan = getPlanByPriceId(priceId);
    if (!plan) return;

    const { data: user } = await supabase
        .from('users')
        .select('id, credits_balance')
        .eq('stripe_customer_id', customerId)
        .single();

    if (!user) return;

    // Add monthly credits on renewal
    await supabase
        .from('users')
        .update({ credits_balance: user.credits_balance + plan.credits })
        .eq('id', user.id);

    await supabase.from('transactions').insert({
        user_id: user.id,
        type: 'subscription',
        credits: plan.credits,
        description: `${plan.name} plan renewal`,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        stripe_payment_intent_id: (invoice as any).payment_intent as string,
    });
}
