import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Sparkles, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';

interface CreditsDisplayProps {
    balance: number;
    plan: string;
    monthlyCredits: number;
}

export function CreditsDisplay({ balance, plan, monthlyCredits }: CreditsDisplayProps) {
    const usagePercent = monthlyCredits > 0 ? ((monthlyCredits - balance) / monthlyCredits) * 100 : 0;

    return (
        <Card className="glass-card border-border/50">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-accent" />
                    Credits Overview
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Balance display */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-3xl font-bold gradient-text">{balance.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">credits remaining</p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center glow-accent">
                        <Zap className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Usage progress */}
                {monthlyCredits > 0 && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Monthly usage</span>
                            <span>{Math.round(usagePercent)}% used</span>
                        </div>
                        <Progress value={usagePercent} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                            {monthlyCredits - balance} of {monthlyCredits} credits used this month
                        </p>
                    </div>
                )}

                {/* Plan info */}
                <div className="pt-2 border-t border-border/50">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-primary" />
                            <span className="font-medium capitalize">{plan} Plan</span>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/pricing">Upgrade</Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
