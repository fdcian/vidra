import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function Spinner({ size = 'md', className }: SpinnerProps) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
    };

    return (
        <Loader2 className={cn('animate-spin text-primary', sizeClasses[size], className)} />
    );
}

interface LoadingScreenProps {
    message?: string;
}

export function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
    return (
        <div className="min-h-[400px] flex flex-col items-center justify-center">
            <div className="relative">
                <div className="w-16 h-16 rounded-2xl gradient-primary animate-pulse" />
                <Spinner size="lg" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white" />
            </div>
            <p className="mt-4 text-muted-foreground">{message}</p>
        </div>
    );
}

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn(
                'bg-muted/50 rounded-lg animate-pulse',
                className
            )}
        />
    );
}

export function JobCardSkeleton() {
    return (
        <div className="glass-card rounded-xl p-4 space-y-4">
            <Skeleton className="h-40 w-full rounded-lg" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="flex justify-between">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-16" />
            </div>
        </div>
    );
}

export function GeneratingAnimation() {
    return (
        <div className="flex items-center justify-center py-8">
            <div className="relative">
                {/* Outer ring */}
                <div className="w-24 h-24 rounded-full border-4 border-primary/20 animate-pulse" />

                {/* Inner spinning ring */}
                <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-transparent border-t-primary animate-spin" />

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                        <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                </div>
            </div>
        </div>
    );
}
