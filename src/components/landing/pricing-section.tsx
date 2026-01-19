'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles } from 'lucide-react';
import { PLANS } from '@/lib/stripe/plans';
import { cn } from '@/lib/utils';

export function PricingSection() {
    const [annual, setAnnual] = useState(false);

    return (
        <section id="pricing" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">Simple Pricing</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Choose Your Plan
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                        Start creating for free. Upgrade when you need more power.
                    </p>

                    {/* Annual toggle */}
                    <div className="inline-flex items-center gap-4 p-1 rounded-full glass">
                        <button
                            onClick={() => setAnnual(false)}
                            className={cn(
                                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                                !annual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                            )}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setAnnual(true)}
                            className={cn(
                                'px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2',
                                annual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                            )}
                        >
                            Annual
                            <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                                2 months free
                            </Badge>
                        </button>
                    </div>
                </div>

                {/* Pricing cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {Object.values(PLANS).map((plan) => {
                        const price = annual ? plan.annualPrice / 12 : plan.price;
                        const isPopular = plan.popular;

                        return (
                            <div
                                key={plan.id}
                                className={cn(
                                    'relative glass-card rounded-2xl p-8 flex flex-col',
                                    isPopular && 'border-primary/50 glow-primary scale-105'
                                )}
                            >
                                {isPopular && (
                                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary border-0">
                                        Most Popular
                                    </Badge>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold">${Math.round(price)}</span>
                                        <span className="text-muted-foreground">/month</span>
                                    </div>
                                    {annual && (
                                        <p className="text-sm text-accent mt-1">
                                            Billed ${plan.annualPrice}/year
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 mb-6 py-3 px-4 rounded-lg bg-primary/10">
                                    <Sparkles className="w-5 h-5 text-primary" />
                                    <span className="font-semibold">{plan.credits.toLocaleString()} credits/month</span>
                                </div>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                            <span className="text-muted-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    className={cn(
                                        'w-full',
                                        isPopular ? 'gradient-primary glow-primary' : ''
                                    )}
                                    variant={isPopular ? 'default' : 'outline'}
                                    asChild
                                >
                                    <Link href={`/signup?plan=${plan.id}${annual ? '&annual=true' : ''}`}>
                                        Get Started
                                    </Link>
                                </Button>
                            </div>
                        );
                    })}
                </div>

                {/* Coupon callout */}
                <div className="mt-12 text-center">
                    <p className="text-muted-foreground">
                        Use code <code className="px-2 py-1 rounded bg-accent/10 text-accent font-mono">LAUNCH20</code> for 20% off your first month!
                    </p>
                </div>
            </div>
        </section>
    );
}
