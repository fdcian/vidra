'use client';

import { Navbar } from '@/components/layout/navbar';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/use-auth';
import { PLANS } from '@/lib/stripe/plans';
import { User, CreditCard, Settings, LogOut, Sparkles, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export default function AccountPage() {
    const { user, signOut } = useAuth();

    const plan = user?.plan || 'free';
    const planDetails = PLANS[plan as keyof typeof PLANS];

    const handleManageBilling = async () => {
        try {
            const response = await fetch('/api/stripe/portal', {
                method: 'POST',
            });
            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            }
        } catch {
            toast.error('Failed to open billing portal');
        }
    };

    const handleSignOut = async () => {
        await signOut();
        toast.success('Signed out successfully');
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar user={user} onSignOut={handleSignOut} />
            <Sidebar credits={user?.credits_balance} />

            <main className="lg:pl-64 pt-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Settings className="w-6 h-6 text-primary" />
                            Account Settings
                        </h1>
                        <p className="text-muted-foreground">
                            Manage your account and subscription
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Profile Card */}
                        <Card className="glass-card border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="w-5 h-5" />
                                    Profile
                                </CardTitle>
                                <CardDescription>Your account information</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold text-white">
                                        {user?.email?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-medium">{user?.email}</p>
                                        <p className="text-sm text-muted-foreground">
                                            Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Subscription Card */}
                        <Card className="glass-card border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <CreditCard className="w-5 h-5" />
                                    Subscription
                                </CardTitle>
                                <CardDescription>Your current plan and billing</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-semibold capitalize">{plan} Plan</h3>
                                            {planDetails?.popular && (
                                                <Badge className="gradient-primary border-0">Popular</Badge>
                                            )}
                                        </div>
                                        {planDetails && (
                                            <p className="text-sm text-muted-foreground">
                                                ${planDetails.price}/month • {planDetails.credits} credits/month
                                            </p>
                                        )}
                                    </div>
                                    <Button variant="outline" onClick={handleManageBilling}>
                                        Manage Billing
                                        <ExternalLink className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-5 h-5 text-accent" />
                                        <span className="font-medium">Credits Balance</span>
                                    </div>
                                    <span className="text-2xl font-bold gradient-text">
                                        {user?.credits_balance ?? 0}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Danger Zone */}
                        <Card className="border-destructive/30">
                            <CardHeader>
                                <CardTitle className="text-destructive flex items-center gap-2">
                                    <LogOut className="w-5 h-5" />
                                    Sign Out
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Sign out of your account on this device.
                                </p>
                                <Button variant="destructive" onClick={handleSignOut}>
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Sign Out
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
