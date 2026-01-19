import { VideoProvider } from './interface';
import { VideoGenerationSettings, ProviderJobStatus } from '@/types/api';

/**
 * Mock provider for development and testing.
 * Simulates video generation with random delays and always succeeds.
 */
export class MockProvider implements VideoProvider {
    name = 'mock';

    // Store mock job states
    private jobs = new Map<
        string,
        { createdAt: number; type: 'text' | 'image'; prompt: string }
    >();

    async createTextToVideo(
        prompt: string,
        settings: VideoGenerationSettings
    ): Promise<string> {
        const jobId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
        this.jobs.set(jobId, {
            createdAt: Date.now(),
            type: 'text',
            prompt,
        });
        console.log(`[MockProvider] Created text-to-video job: ${jobId}`, {
            prompt,
            settings,
        });
        return jobId;
    }

    async createImageToVideo(
        imageUrl: string,
        prompt: string,
        settings: VideoGenerationSettings
    ): Promise<string> {
        const jobId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
        this.jobs.set(jobId, {
            createdAt: Date.now(),
            type: 'image',
            prompt,
        });
        console.log(`[MockProvider] Created image-to-video job: ${jobId}`, {
            imageUrl,
            prompt,
            settings,
        });
        return jobId;
    }

    async getJobStatus(jobId: string): Promise<ProviderJobStatus> {
        const job = this.jobs.get(jobId);
        if (!job) {
            return { status: 'failed', error: 'Job not found' };
        }

        const elapsed = Date.now() - job.createdAt;
        const processingTime = 10000; // 10 seconds mock processing time

        if (elapsed < 2000) {
            return { status: 'queued', progress: 0 };
        } else if (elapsed < processingTime) {
            const progress = Math.min(90, Math.floor(((elapsed - 2000) / (processingTime - 2000)) * 90));
            return { status: 'processing', progress };
        } else {
            // Job complete - return a sample video URL
            return {
                status: 'completed',
                progress: 100,
                resultUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
            };
        }
    }
}
