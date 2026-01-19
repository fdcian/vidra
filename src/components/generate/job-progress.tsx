'use client';

import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, RefreshCw, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { VideoPlayer } from '@/components/shared/video-player';
import { Job, JobStatus } from '@/types/database';

interface JobProgressProps {
    job: Job;
    onPoll: () => Promise<Job | null>;
    onDownload: (url: string) => void;
}

const statusConfig: Record<JobStatus, { label: string; color: string; icon: typeof Loader2 }> = {
    queued: { label: 'Queued', color: 'bg-yellow-500/20 text-yellow-500', icon: Loader2 },
    processing: { label: 'Processing', color: 'bg-blue-500/20 text-blue-500', icon: Loader2 },
    completed: { label: 'Completed', color: 'bg-green-500/20 text-green-500', icon: CheckCircle2 },
    failed: { label: 'Failed', color: 'bg-red-500/20 text-red-500', icon: AlertCircle },
};

export function JobProgress({ job, onPoll, onDownload }: JobProgressProps) {
    const [currentJob, setCurrentJob] = useState(job);
    const [progress, setProgress] = useState(0);
    const [polling, setPolling] = useState(job.status === 'queued' || job.status === 'processing');

    useEffect(() => {
        if (!polling) return;

        const interval = setInterval(async () => {
            const updatedJob = await onPoll();
            if (updatedJob) {
                setCurrentJob(updatedJob);

                // Simulate progress
                if (updatedJob.status === 'queued') {
                    setProgress(10);
                } else if (updatedJob.status === 'processing') {
                    setProgress((prev) => Math.min(prev + 10, 90));
                } else if (updatedJob.status === 'completed') {
                    setProgress(100);
                    setPolling(false);
                } else if (updatedJob.status === 'failed') {
                    setPolling(false);
                }
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [polling, onPoll]);

    const config = statusConfig[currentJob.status];
    const StatusIcon = config.icon;

    return (
        <div className="glass-card rounded-xl p-6 space-y-4">
            {/* Status header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <StatusIcon
                        className={`w-5 h-5 ${currentJob.status === 'queued' || currentJob.status === 'processing' ? 'animate-spin' : ''}`}
                    />
                    <div>
                        <h3 className="font-medium">
                            {currentJob.type === 'text2video' ? 'Text to Video' : 'Image to Video'}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{currentJob.prompt}</p>
                    </div>
                </div>
                <Badge variant="secondary" className={config.color}>
                    {config.label}
                </Badge>
            </div>

            {/* Progress bar */}
            {(currentJob.status === 'queued' || currentJob.status === 'processing') && (
                <div className="space-y-2">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground text-center">
                        {currentJob.status === 'queued'
                            ? 'Waiting in queue...'
                            : `Generating your video... ${progress}%`}
                    </p>
                </div>
            )}

            {/* Completed - show video */}
            {currentJob.status === 'completed' && currentJob.result_url && (
                <div className="space-y-4">
                    <VideoPlayer
                        src={currentJob.result_url}
                        onDownload={() => onDownload(currentJob.result_url!)}
                    />
                    <Button
                        className="w-full"
                        variant="outline"
                        onClick={() => onDownload(currentJob.result_url!)}
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download Video
                    </Button>
                </div>
            )}

            {/* Failed - show error */}
            {currentJob.status === 'failed' && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium text-destructive">Generation Failed</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                {currentJob.error_message || 'An unexpected error occurred. Please try again.'}
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" className="mt-4 w-full" onClick={() => window.location.reload()}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Try Again
                    </Button>
                </div>
            )}

            {/* Job details */}
            <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t border-border/50">
                <span>Credits used: {currentJob.credits_cost}</span>
                <span>{new Date(currentJob.created_at).toLocaleString()}</span>
            </div>
        </div>
    );
}
