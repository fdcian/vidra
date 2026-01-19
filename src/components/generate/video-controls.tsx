'use client';

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Duration, AspectRatio } from '@/types/database';
import { Monitor, Smartphone, Square } from 'lucide-react';

interface VideoControlsProps {
    duration: Duration;
    aspectRatio: AspectRatio;
    onDurationChange: (duration: Duration) => void;
    onAspectRatioChange: (ratio: AspectRatio) => void;
}

const durations: { value: Duration; label: string }[] = [
    { value: 5, label: '5s' },
    { value: 10, label: '10s' },
    { value: 15, label: '15s' },
];

const aspectRatios: { value: AspectRatio; label: string; icon: typeof Monitor }[] = [
    { value: '16:9', label: 'Landscape', icon: Monitor },
    { value: '9:16', label: 'Portrait', icon: Smartphone },
    { value: '1:1', label: 'Square', icon: Square },
];

export function VideoControls({
    duration,
    aspectRatio,
    onDurationChange,
    onAspectRatioChange,
}: VideoControlsProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Duration */}
            <div className="space-y-2">
                <Label className="text-sm font-medium">Duration</Label>
                <div className="flex gap-2">
                    {durations.map((d) => (
                        <Button
                            key={d.value}
                            type="button"
                            variant="outline"
                            className={cn(
                                'flex-1 glass-card border-border/50',
                                duration === d.value && 'border-primary bg-primary/10'
                            )}
                            onClick={() => onDurationChange(d.value)}
                        >
                            {d.label}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Aspect ratio */}
            <div className="space-y-2">
                <Label className="text-sm font-medium">Aspect Ratio</Label>
                <div className="flex gap-2">
                    {aspectRatios.map((ar) => {
                        const Icon = ar.icon;
                        return (
                            <Button
                                key={ar.value}
                                type="button"
                                variant="outline"
                                className={cn(
                                    'flex-1 glass-card border-border/50',
                                    aspectRatio === ar.value && 'border-primary bg-primary/10'
                                )}
                                onClick={() => onAspectRatioChange(ar.value)}
                            >
                                <Icon className="w-4 h-4 mr-1" />
                                {ar.value}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
