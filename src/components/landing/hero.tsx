import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Sparkles, Zap, Film } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '64px 64px',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-sm text-muted-foreground">AI-Powered Video Generation</span>
                </div>

                {/* Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                    <span className="block">Transform Your Ideas</span>
                    <span className="block gradient-text text-glow">Into Stunning Videos</span>
                </h1>

                {/* Subheading */}
                <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-10">
                    Create cinematic AI videos from text and images in minutes.
                    No editing skills required. Just describe your vision and let Vidra bring it to life.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <Button size="lg" className="gradient-primary glow-primary text-lg px-8 py-6" asChild>
                        <Link href="/signup">
                            Start Creating Free
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                        <Link href="#demo">
                            <Play className="mr-2 w-5 h-5" />
                            Watch Demo
                        </Link>
                    </Button>
                </div>

                {/* Feature highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    {[
                        { icon: Zap, label: 'Lightning Fast', desc: 'Generate videos in seconds' },
                        { icon: Film, label: 'Cinematic Quality', desc: 'Professional-grade output' },
                        { icon: Sparkles, label: 'AI Powered', desc: 'State-of-the-art models' },
                    ].map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div key={feature.label} className="glass-card rounded-xl p-4 text-left">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-semibold mb-1">{feature.label}</h3>
                                <p className="text-sm text-muted-foreground">{feature.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>
    );
}
