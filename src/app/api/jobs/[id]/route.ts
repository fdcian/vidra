import { createClient, createServiceClient } from '@/lib/supabase/server';
import { getProvider } from '@/lib/providers/factory';
import { ProviderName } from '@/lib/providers/factory';
import { NextResponse } from 'next/server';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = await createClient();

        // Get authenticated user
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get job
        const { data: job, error } = await supabase
            .from('jobs')
            .select('*')
            .eq('id', id)
            .eq('user_id', user.id)
            .single();

        if (error || !job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        // If job is still processing, poll the provider
        if ((job.status === 'queued' || job.status === 'processing') && job.provider_job_id) {
            const provider = getProvider(job.provider as ProviderName);
            const status = await provider.getJobStatus(job.provider_job_id);

            // Update job if status changed
            if (status.status !== job.status || status.resultUrl) {
                const serviceClient = await createServiceClient();
                const updateData: Record<string, unknown> = { status: status.status };

                if (status.resultUrl) {
                    updateData.result_url = status.resultUrl;
                }
                if (status.error) {
                    updateData.error_message = status.error;
                }

                const { data: updatedJob } = await serviceClient
                    .from('jobs')
                    .update(updateData)
                    .eq('id', id)
                    .select()
                    .single();

                return NextResponse.json({ data: updatedJob || { ...job, ...updateData } });
            }
        }

        return NextResponse.json({ data: job });
    } catch (error) {
        console.error('Error fetching job:', error);
        return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
    }
}
