'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Download, Play, Clock, Sparkles, Film, ImageIcon } from 'lucide-react';
import { Job, JobStatus } from '@/types/database';
import { JobCardSkeleton } from '@/components/shared/loading-states';

interface JobHistoryProps {
    jobs: Job[];
    loading: boolean;
    onDownload: (url: string) => void;
}

const statusConfig: Record<JobStatus, { label: string; color: string }> = {
    queued: { label: 'Queued', color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' },
    processing: { label: 'Processing', color: 'bg-blue-500/20 text-blue-500 border-blue-500/30' },
    completed: { label: 'Completed', color: 'bg-green-500/20 text-green-500 border-green-500/30' },
    failed: { label: 'Failed', color: 'bg-red-500/20 text-red-500 border-red-500/30' },
};

export function JobHistory({ jobs, loading, onDownload }: JobHistoryProps) {
    const [filter, setFilter] = useState<JobStatus | 'all'>('all');

    const filteredJobs = filter === 'all' ? jobs : jobs.filter((job) => job.status === filter);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <JobCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Filter */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Your Videos</h2>
                <Select value={filter} onValueChange={(v) => setFilter(v as JobStatus | 'all')}>
                    <SelectTrigger className="w-[180px] glass-card border-border/50">
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent className="glass">
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="queued">Queued</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Jobs grid */}
            {filteredJobs.length === 0 ? (
                <div className="text-center py-12 glass-card rounded-xl">
                    <Film className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="font-medium mb-2">No videos yet</h3>
                    <p className="text-sm text-muted-foreground">
                        Start creating videos to see them here!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.map((job) => (
                        <JobCard key={job.id} job={job} onDownload={onDownload} />
                    ))}
                </div>
            )}
        </div>
    );
}

function JobCard({ job, onDownload }: { job: Job; onDownload: (url: string) => void }) {
    const config = statusConfig[job.status];
    const isCompleted = job.status === 'completed' && job.result_url;

    return (
        <div className="glass-card rounded-xl overflow-hidden group">
            {/* Thumbnail / Preview */}
            <div className="relative aspect-video bg-muted/50">
                {job.image_url ? (
                    <img src={job.image_url} alt="Input" className="w-full h-full object-cover" />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                        {job.type === 'text2video' ? (
                            <Sparkles className="w-8 h-8 text-primary/50" />
                        ) : (
                            <ImageIcon className="w-8 h-8 text-primary/50" />
                        )}
                    </div>
                )}

                {/* Play overlay for completed videos */}
                {isCompleted && (
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button
                            size="icon"
                            className="w-12 h-12 rounded-full gradient-primary"
                            onClick={() => window.open(job.result_url!, '_blank')}
                        >
                            <Play className="w-5 h-5 ml-0.5" />
                        </Button>
                    </div>
                )}

                {/* Status badge */}
                <Badge className={`absolute top-2 right-2 ${config.color} border`}>
                    {config.label}
                </Badge>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
                <p className="text-sm line-clamp-2">{job.prompt}</p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(job.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {job.credits_cost} credits
                    </div>
                </div>

                {/* Download button */}
                {isCompleted && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => onDownload(job.result_url!)}
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                    </Button>
                )}
            </div>
        </div>
    );
}
