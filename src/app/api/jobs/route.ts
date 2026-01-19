import { createClient, createServiceClient } from '@/lib/supabase/server';
import { getProvider, getDefaultProviderName } from '@/lib/providers/factory';
import { calculateCreditCost } from '@/lib/credits';
import { CreateJobRequest } from '@/types/api';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Fetch user's jobs
        const { data: jobs, error } = await supabase
            .from('jobs')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(50);

        if (error) throw error;

        return NextResponse.json({ data: jobs });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Parse request body
        const body: CreateJobRequest = await request.json();
        const { type, prompt, imageUrl, settings } = body;

        // Validate required fields
        if (!type || !prompt || !settings) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (type === 'image2video' && !imageUrl) {
            return NextResponse.json({ error: 'Image URL required for image-to-video' }, { status: 400 });
        }

        // Calculate credit cost
        const creditsCost = calculateCreditCost(type, settings.duration, settings.aspectRatio);

        // Get user profile and check credits
        const serviceClient = await createServiceClient();
        const { data: userProfile, error: userError } = await serviceClient
            .from('users')
            .select('credits_balance')
            .eq('id', authUser.id)
            .single();

        if (userError || !userProfile) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        if (userProfile.credits_balance < creditsCost) {
            return NextResponse.json({ error: 'Insufficient credits' }, { status: 402 });
        }

        // Get provider
        const providerName = getDefaultProviderName();
        const provider = getProvider(providerName);

        // Create job in provider
        let providerJobId: string;
        if (type === 'text2video') {
            providerJobId = await provider.createTextToVideo(prompt, settings);
        } else {
            providerJobId = await provider.createImageToVideo(imageUrl!, prompt, settings);
        }

        // Create job record
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const jobData: any = {
            user_id: authUser.id,
            type,
            prompt,
            image_url: imageUrl || null,
            settings: JSON.parse(JSON.stringify(settings)),
            status: 'queued',
            provider: providerName,
            provider_job_id: providerJobId,
            credits_cost: creditsCost,
        };
        const { data: job, error: jobError } = await serviceClient
            .from('jobs')
            .insert(jobData)
            .select()
            .single();

        if (jobError) throw jobError;

        // Deduct credits
        await serviceClient
            .from('users')
            .update({ credits_balance: userProfile.credits_balance - creditsCost })
            .eq('id', authUser.id);

        // Record transaction
        await serviceClient.from('transactions').insert({
            user_id: authUser.id,
            type: 'spend',
            credits: -creditsCost,
            description: `Video generation: ${type}`,
        });

        return NextResponse.json({ data: job });
    } catch (error) {
        console.error('Error creating job:', error);
        return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
    }
}
