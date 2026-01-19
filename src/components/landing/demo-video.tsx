'use client';

import { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DemoVideo() {
    const [playing, setPlaying] = useState(false);

    return (
        <section id="demo" className="py-24 relative">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        See Vidra in Action
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Watch how easy it is to create stunning AI videos
                    </p>
                </div>

                <div className="relative rounded-2xl overflow-hidden glass-card border border-border/50 glow-primary aspect-video group">
                    {/* Video placeholder with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />

                    {/* Fake video content - replace with actual demo video */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {!playing ? (
                            <Button
                                size="lg"
                                className="gradient-primary glow-primary rounded-full w-20 h-20 p-0"
                                onClick={() => setPlaying(true)}
                            >
                                <Play className="w-8 h-8 ml-1" />
                            </Button>
                        ) : (
                            <div className="absolute inset-0">
                                {/* Placeholder for actual video */}
                                <div className="w-full h-full flex items-center justify-center bg-black/50">
                                    <div className="text-center">
                                        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                                        <p className="text-muted-foreground">Demo video loading...</p>
                                        <p className="text-sm text-muted-foreground/60 mt-2">
                                            (Replace with actual demo video URL)
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    className="absolute bottom-4 right-4"
                                    onClick={() => setPlaying(false)}
                                >
                                    <Pause className="w-4 h-4 mr-2" />
                                    Pause
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Decorative elements */}
                    {!playing && (
                        <>
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                                    <div className="w-1/3 h-full gradient-primary rounded-full" />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
