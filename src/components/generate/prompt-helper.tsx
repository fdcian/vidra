'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, Camera, Sun, Heart, Sparkles, Plus } from 'lucide-react';
import { PROMPT_HELPERS } from '@/lib/credits';

interface PromptHelperProps {
    onInsert: (text: string) => void;
}

const categories = [
    { key: 'cameraMovement', label: 'Camera Movement', icon: Camera },
    { key: 'lighting', label: 'Lighting', icon: Sun },
    { key: 'mood', label: 'Mood', icon: Heart },
    { key: 'quality', label: 'Quality', icon: Sparkles },
] as const;

export function PromptHelper({ onInsert }: PromptHelperProps) {
    const [open, setOpen] = useState(false);

    const handleInsert = (text: string) => {
        onInsert(text);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="glass-card border-border/50">
                    <Lightbulb className="w-4 h-4 mr-2" />
                    Prompt Helper
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px] glass overflow-y-auto">
                <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-accent" />
                        Prompt Helper
                    </SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-6">
                    <p className="text-sm text-muted-foreground">
                        Click on any keyword to add it to your prompt. Combine multiple elements for best results.
                    </p>

                    {categories.map((category) => {
                        const Icon = category.icon;
                        const suggestions = PROMPT_HELPERS[category.key];

                        return (
                            <div key={category.key}>
                                <div className="flex items-center gap-2 mb-3">
                                    <Icon className="w-4 h-4 text-primary" />
                                    <h3 className="font-medium">{category.label}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {suggestions.map((suggestion) => (
                                        <Badge
                                            key={suggestion}
                                            variant="secondary"
                                            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1"
                                            onClick={() => handleInsert(suggestion)}
                                        >
                                            <Plus className="w-3 h-3 mr-1" />
                                            {suggestion}
                                        </Badge>
                                    ))}
                                </div>
                                <Separator className="mt-4" />
                            </div>
                        );
                    })}

                    <div className="glass-card rounded-xl p-4 mt-6">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-accent" />
                            Pro Tips
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li>• Start with the main subject, then add camera and lighting</li>
                            <li>• Use quality keywords like &quot;8K&quot;, &quot;cinematic&quot;, &quot;detailed&quot;</li>
                            <li>• Describe motion: &quot;slowly panning&quot;, &quot;dramatic zoom&quot;</li>
                            <li>• Add atmosphere: &quot;volumetric fog&quot;, &quot;lens flare&quot;</li>
                        </ul>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
