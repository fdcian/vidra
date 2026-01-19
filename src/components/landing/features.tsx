import {
    Wand2,
    ImageIcon,
    Layers,
    Clock,
    Palette,
    Download,
    Zap,
    Shield,
    Sparkles
} from 'lucide-react';

const features = [
    {
        icon: Wand2,
        title: 'Text to Video',
        description: 'Describe your vision in words and watch it transform into a stunning video with cinematic quality.',
        gradient: 'from-purple-500 to-pink-500',
    },
    {
        icon: ImageIcon,
        title: 'Image to Video',
        description: 'Upload any image and add motion. Perfect for bringing photos, artwork, and designs to life.',
        gradient: 'from-cyan-500 to-blue-500',
    },
    {
        icon: Layers,
        title: 'Style Presets',
        description: 'Choose from cinematic, anime, realistic, and more. Each style is crafted for stunning results.',
        gradient: 'from-orange-500 to-red-500',
    },
    {
        icon: Clock,
        title: 'Flexible Duration',
        description: 'Create 5, 10, or 15 second clips. Perfect for social media, ads, or creative projects.',
        gradient: 'from-green-500 to-emerald-500',
    },
    {
        icon: Palette,
        title: 'Aspect Ratios',
        description: 'Output in 16:9, 9:16, or 1:1. Optimized for any platform from YouTube to TikTok.',
        gradient: 'from-violet-500 to-purple-500',
    },
    {
        icon: Download,
        title: 'Instant Download',
        description: 'Download your videos in high quality MP4 format. No watermarks, no restrictions.',
        gradient: 'from-pink-500 to-rose-500',
    },
];

const stats = [
    { value: '10K+', label: 'Videos Created' },
    { value: '2K+', label: 'Active Creators' },
    { value: '99%', label: 'Satisfaction Rate' },
    { value: '<30s', label: 'Avg Generation Time' },
];

export function Features() {
    return (
        <section id="features" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">Powerful Features</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Everything You Need to Create
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Professional video creation tools powered by cutting-edge AI technology.
                        Simple enough for beginners, powerful enough for pros.
                    </p>
                </div>

                {/* Features grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className="group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
                            >
                                <div
                                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Stats bar */}
                <div className="glass-card rounded-2xl p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trust badges */}
                <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-accent" />
                        <span className="text-sm">Enterprise Security</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-accent" />
                        <span className="text-sm">99.9% Uptime</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-accent" />
                        <span className="text-sm">Latest AI Models</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
