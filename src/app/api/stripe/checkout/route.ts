import { createClient, createServiceClient } from '@/lib/supabase/server';
import { stripe, createCustomer, createCheckoutSession } from '@/lib/stripe/client';
import { PLANS } from '@/lib/stripe/plans';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Parse request
        const body = await request.json();
        const { planId, annual, couponCode } = body;

        // Validate plan
        const plan = PLANS[planId as keyof typeof PLANS];
        if (!plan) {
            return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
        }

        // Get user profile
        const serviceClient = await createServiceClient();
        const { data: userProfile } = await serviceClient
            .from('users')
            .select('stripe_customer_id')
            .eq('id', authUser.id)
            .single();

        // Create or get Stripe customer
        let customerId = userProfile?.stripe_customer_id;
        if (!customerId) {
            const customer = await createCustomer(authUser.email!, authUser.id);
            customerId = customer.id;

            // Save customer ID to profile
            await serviceClient
                .from('users')
                .update({ stripe_customer_id: customerId })
                .eq('id', authUser.id);
        }

        // Look up coupon if provided
        let stripeCouponId: string | undefined;
        if (couponCode) {
            const { data: coupon } = await serviceClient
                .from('coupons')
                .select('*')
                .eq('code', couponCode.toUpperCase())
                .single();

            if (coupon) {
                // Create or get Stripe coupon
                try {
                    const existingCoupons = await stripe.coupons.list({ limit: 100 });
                    const existingCoupon = existingCoupons.data.find(c => c.name === coupon.code);

                    if (existingCoupon) {
                        stripeCouponId = existingCoupon.id;
                    } else {
                        const stripeCoupon = await stripe.coupons.create({
                            percent_off: coupon.discount_percent,
                            duration: coupon.first_month_only ? 'once' : 'forever',
                            name: coupon.code,
                        });
                        stripeCouponId = stripeCoupon.id;
                    }
                } catch {
                    // Coupon creation failed, continue without it
                    console.error('Failed to create/get Stripe coupon');
                }
            }
        }

        // Get price ID
        const priceId = annual ? plan.stripeAnnualPriceId : plan.stripePriceId;
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

        // Create checkout session
        const session = await createCheckoutSession({
            customerId,
            priceId,
            successUrl: `${appUrl}/generate?session_id={CHECKOUT_SESSION_ID}`,
            cancelUrl: `${appUrl}/pricing`,
            couponId: stripeCouponId,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Error creating checkout session:', error);
        return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
    }
}
