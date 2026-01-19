import { createClient } from '@/lib/supabase/server';
import { createPortalSession } from '@/lib/stripe/client';
import { NextResponse } from 'next/server';

export async function POST() {
    try {
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get user's Stripe customer ID
        const { data: userProfile } = await supabase
            .from('users')
            .select('stripe_customer_id')
            .eq('id', authUser.id)
            .single();

        if (!userProfile?.stripe_customer_id) {
            return NextResponse.json({ error: 'No billing account found' }, { status: 404 });
        }

        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

        // Create portal session
        const session = await createPortalSession({
            customerId: userProfile.stripe_customer_id,
            returnUrl: `${appUrl}/account`,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Error creating portal session:', error);
        return NextResponse.json({ error: 'Failed to create portal session' }, { status: 500 });
    }
}
