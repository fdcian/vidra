'use client';

import { useState, useCallback } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navbar } from '@/components/layout/navbar';
import { Sidebar } from '@/components/layout/sidebar';
import { TextToVideo } from '@/components/generate/text-to-video';
import { ImageToVideo } from '@/components/generate/image-to-video';
import { PromptHelper } from '@/components/generate/prompt-helper';
import { JobProgress } from '@/components/generate/job-progress';
import { useAuth } from '@/hooks/use-auth';
import { useJobs } from '@/hooks/use-jobs';
import { Wand2, ImageIcon, Sparkles } from 'lucide-react';
import { Job, Duration, AspectRatio } from '@/types/database';
import { toast } from 'sonner';

export default function GeneratePage() {
    const { user, signOut } = useAuth();
    const { createJob, pollJobStatus } = useJobs(user?.id);
    const [currentJob, setCurrentJob] = useState<Job | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [promptValue, setPromptValue] = useState('');

    const handleTextGenerate = async (data: {
        prompt: string;
        style: string;
        duration: Duration;
        aspectRatio: AspectRatio;
    }) => {
        setIsGenerating(true);
        try {
            const job = await createJob({
                type: 'text2video',
                prompt: `${data.prompt} [style: ${data.style}]`,
                settings: {
                    duration: data.duration,
                    aspectRatio: data.aspectRatio,
                    style: data.style,
                },
            });
            setCurrentJob(job);
            toast.success('Video generation started!');
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to start generation');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleImageGenerate = async (data: {
        imageFile: File;
        prompt: string;
        duration: Duration;
        aspectRatio: AspectRatio;
    }) => {
        setIsGenerating(true);
        try {
            // In production, upload the image to R2 first
            // For now, create a local URL
            const imageUrl = URL.createObjectURL(data.imageFile);

            const job = await createJob({
                type: 'image2video',
                prompt: data.prompt,
                imageUrl: imageUrl,
                settings: {
                    duration: data.duration,
                    aspectRatio: data.aspectRatio,
                },
            });
            setCurrentJob(job);
            toast.success('Video generation started!');
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to start generation');
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePoll = useCallback(async (): Promise<Job | null> => {
        if (!currentJob) return null;
        return await pollJobStatus(currentJob.id);
    }, [currentJob, pollJobStatus]);

    const handleDownload = (url: string) => {
        window.open(url, '_blank');
    };

    const handlePromptInsert = (text: string) => {
        setPromptValue((prev) => (prev ? `${prev}, ${text}` : text));
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar user={user} onSignOut={signOut} />
            <Sidebar credits={user?.credits_balance} />

            <main className="lg:pl-64 pt-16 relative overflow-hidden">
                {/* Ambient background effects */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
                    <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
                </div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 py-12">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold flex items-center gap-3 gradient-text text-glow tracking-tight mb-3">
                                <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                                Generate Video
                            </h1>
                            <p className="text-lg text-muted-foreground/80 max-w-2xl font-light">
                                Transform your ideas into stunning AI-generated videos.
                                Choose your preferred generation method below.
                            </p>
                        </div>
                        <PromptHelper onInsert={handlePromptInsert} />
                    </div>

                    {/* Main content */}
                    <Tabs defaultValue="text" className="space-y-8">
                        <TabsList className="grid w-full max-w-md grid-cols-2 p-1 glass-card bg-background/20 backdrop-blur-xl border-white/5">
                            <TabsTrigger value="text" className="flex items-center gap-2 py-3 data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all duration-300">
                                <Wand2 className="w-4 h-4" />
                                Text into Video
                            </TabsTrigger>
                            <TabsTrigger value="image" className="flex items-center gap-2 py-3 data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all duration-300">
                                <ImageIcon className="w-4 h-4" />
                                Image into Video
                            </TabsTrigger>
                        </TabsList>

                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                            <TabsContent value="text" className="relative glass-card rounded-2xl p-8 md:p-10 mt-0">
                                <TextToVideo
                                    onGenerate={handleTextGenerate}
                                    credits={user?.credits_balance ?? 0}
                                    isGenerating={isGenerating}
                                />
                            </TabsContent>

                            <TabsContent value="image" className="relative glass-card rounded-2xl p-8 md:p-10 mt-0">
                                <ImageToVideo
                                    onGenerate={handleImageGenerate}
                                    credits={user?.credits_balance ?? 0}
                                    isGenerating={isGenerating}
                                />
                            </TabsContent>
                        </div>
                    </Tabs>

                    {/* Current job progress */}
                    {currentJob && (
                        <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Creating Magic
                            </h2>
                            <JobProgress
                                job={currentJob}
                                onPoll={handlePoll}
                                onDownload={handleDownload}
                            />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
