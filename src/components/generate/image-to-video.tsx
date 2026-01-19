'use client';

import { useState, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ImageIcon, Upload, X, Sparkles, Loader2 } from 'lucide-react';
import { calculateCreditCost } from '@/lib/credits';
import { Duration, AspectRatio } from '@/types/database';
import { VideoControls } from './video-controls';

interface ImageToVideoProps {
    onGenerate: (data: {
        imageFile: File;
        prompt: string;
        duration: Duration;
        aspectRatio: AspectRatio;
    }) => Promise<void>;
    credits: number;
    isGenerating: boolean;
}

export function ImageToVideo({ onGenerate, credits, isGenerating }: ImageToVideoProps) {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [duration, setDuration] = useState<Duration>(5);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const creditCost = calculateCreditCost('image2video', duration, aspectRatio);
    const canAfford = credits >= creditCost;

    const handleFileSelect = (file: File) => {
        if (!file.type.startsWith('image/')) return;
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFileSelect(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleSubmit = async () => {
        if (!imageFile || !prompt.trim() || !canAfford || isGenerating) return;
        await onGenerate({ imageFile, prompt, duration, aspectRatio });
    };

    return (
        <div className="space-y-6">
            {/* Image upload */}
            <div className="space-y-2">
                <Label className="text-sm font-medium">Upload Image</Label>
                {!imagePreview ? (
                    <div
                        className={`
              relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
              transition-all duration-200
              ${isDragging ? 'border-primary bg-primary/5' : 'border-border/50 hover:border-primary/50'}
            `}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileSelect(file);
                            }}
                        />
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <Upload className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium">Drag and drop your image here</p>
                                <p className="text-sm text-muted-foreground">or click to browse</p>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Supports JPG, PNG, WebP (max 10MB)
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="relative rounded-xl overflow-hidden glass-card">
                        <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-48 object-cover"
                        />
                        <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-2 right-2"
                            onClick={removeImage}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                )}
            </div>

            {/* Motion prompt */}
            <div className="space-y-2">
                <Label htmlFor="motion-prompt" className="text-sm font-medium">
                    Describe the motion
                </Label>
                <Textarea
                    id="motion-prompt"
                    placeholder="Camera slowly zooms in while the subject turns to face the viewer, hair blowing in the wind, subtle smile..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[100px] resize-none glass-card border-border/50 focus:border-primary"
                />
                <p className="text-xs text-muted-foreground">
                    Describe how you want the image to animate and come to life.
                </p>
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
                    disabled={!imageFile || !prompt.trim() || !canAfford || isGenerating}
                    onClick={handleSubmit}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <ImageIcon className="mr-2 h-4 w-4" />
                            Animate Image
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
