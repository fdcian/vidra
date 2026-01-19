'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Sparkles, Loader2 } from 'lucide-react';
import { STYLE_PRESETS, calculateCreditCost } from '@/lib/credits';
import { Duration, AspectRatio } from '@/types/database';
import { VideoControls } from './video-controls';

interface TextToVideoProps {
    onGenerate: (data: {
        prompt: string;
        style: string;
        duration: Duration;
        aspectRatio: AspectRatio;
    }) => Promise<void>;
    credits: number;
    isGenerating: boolean;
}

export function TextToVideo({ onGenerate, credits, isGenerating }: TextToVideoProps) {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('cinematic');
    const [duration, setDuration] = useState<Duration>(5);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');

    const creditCost = calculateCreditCost('text2video', duration, aspectRatio);
    const canAfford = credits >= creditCost;

    const handleSubmit = async () => {
        if (!prompt.trim() || !canAfford || isGenerating) return;
        await onGenerate({ prompt, style, duration, aspectRatio });
    };

    return (
        <div className="space-y-6">
            {/* Prompt input */}
            <div className="space-y-2">
                <Label htmlFor="prompt" className="text-sm font-medium">
                    Describe your video
                </Label>
                <Textarea
                    id="prompt"
                    placeholder="A cinematic drone shot flying over a futuristic city at sunset, with neon lights reflecting off glass skyscrapers, volumetric fog, ultra detailed 8K..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] resize-none glass-card border-border/50 focus:border-primary"
                />
                <p className="text-xs text-muted-foreground">
                    Be descriptive! Include camera movement, lighting, mood, and quality keywords.
                </p>
            </div>

            {/* Style preset */}
            <div className="space-y-2">
                <Label className="text-sm font-medium">Style Preset</Label>
                <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger className="glass-card border-border/50">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass">
                        {STYLE_PRESETS.map((preset) => (
                            <SelectItem key={preset.id} value={preset.id}>
                                <div className="flex flex-col">
                                    <span>{preset.name}</span>
                                    <span className="text-xs text-muted-foreground">{preset.description}</span>
                                </div>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Video controls */}
            <VideoControls
                duration={duration}
                aspectRatio={aspectRatio}
                onDurationChange={setDuration}
                onAspectRatioChange={setAspectRatio}
            />

            {/* Generate button */}
            <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span className="text-sm">
                            Cost: <span className="font-semibold text-accent">{creditCost} credits</span>
                        </span>
                    </div>
                    {!canAfford && (
                        <span className="text-sm text-destructive">Insufficient credits</span>
                    )}
                </div>

                <Button
                    className="w-full gradient-primary glow-primary"
                    size="lg"
                    disabled={!prompt.trim() || !canAfford || isGenerating}
                    onClick={handleSubmit}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate Video
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
