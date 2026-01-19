import { VideoGenerationSettings, ProviderJobStatus } from '@/types/api';

/**
 * Abstract interface for video generation providers.
 * Implement this interface to add new AI video generation services.
 */
export interface VideoProvider {
    name: string;

    /**
     * Create a video from a text prompt
     * @param prompt - The text description for the video
     * @param settings - Generation settings (duration, aspect ratio, style)
     * @returns Provider-specific job ID
     */
    createTextToVideo(
        prompt: string,
        settings: VideoGenerationSettings
    ): Promise<string>;

    /**
     * Create a video from an image with motion
     * @param imageUrl - URL of the source image
     * @param prompt - Motion/animation description
     * @param settings - Generation settings (duration, aspect ratio, style)
     * @returns Provider-specific job ID
     */
    createImageToVideo(
        imageUrl: string,
        prompt: string,
        settings: VideoGenerationSettings
    ): Promise<string>;

    /**
     * Get the current status of a generation job
     * @param jobId - Provider-specific job ID
     * @returns Current status including result URL if completed
     */
    getJobStatus(jobId: string): Promise<ProviderJobStatus>;
}
