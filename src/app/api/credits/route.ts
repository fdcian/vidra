import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get user profile with credits
        const { data: userProfile, error } = await supabase
            .from('users')
            .select('credits_balance, plan')
            .eq('id', authUser.id)
            .single();

        if (error) {
            console.error('Error fetching user profile:', error);
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            data: {
                balance: userProfile?.credits_balance ?? 0,
                plan: userProfile?.plan ?? 'free',
            },
        });
    } catch (error) {
        console.error('Error fetching credits:', error);
        return NextResponse.json({ error: 'Failed to fetch credits' }, { status: 500 });
    }
}
