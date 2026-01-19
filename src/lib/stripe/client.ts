import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('Warning: STRIPE_SECRET_KEY is not set');
}
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

// Only initialize Stripe if the key is present
// This allows the build to succeed without runtime env vars
export const stripe = stripeSecretKey
    ? new Stripe(stripeSecretKey, {
        apiVersion: '2025-12-15.clover',
        typescript: true,
    })
    : (null as unknown as Stripe);

export async function createCheckoutSession({
    customerId,
    priceId,
    successUrl,
    cancelUrl,
    couponId,
}: {
    customerId: string;
    priceId: string;
    successUrl: string;
    cancelUrl: string;
    couponId?: string;
}) {
    const session = await stripe.checkout.sessions.create({
        customer: customerId,
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [
            {
                price: priceId,
                quantity: 1,
            },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        ...(couponId && {
            discounts: [{ coupon: couponId }],
        }),
    });

    return session;
}

export async function createPortalSession({
    customerId,
    returnUrl,
}: {
    customerId: string;
    returnUrl: string;
}) {
    const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
    });

    return session;
}

export async function createCustomer(email: string, userId: string) {
    const customer = await stripe.customers.create({
        email,
        metadata: {
            supabase_user_id: userId,
        },
    });

    return customer;
}

export function constructWebhookEvent(
    payload: string | Buffer,
    signature: string,
    webhookSecret: string
) {
    return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}
