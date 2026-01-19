'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Zap, Loader2, Mail, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';

// Force dynamic rendering to avoid prerendering with missing env vars
export const dynamic = 'force-dynamic';

function SignUpForm() {
    const searchParams = useSearchParams();
    const { signUp } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const plan = searchParams.get('plan');
    const annual = searchParams.get('annual') === 'true';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            await signUp(email, password);
            setEmailSent(true);
            toast.success('Check your email to confirm your account!');
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to sign up');
        } finally {
            setLoading(false);
        }
    };

    if (emailSent) {
        return (
            <Card className="w-full max-w-md glass-card border-border/50">
                <CardContent className="pt-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-xl font-bold mb-2">Check your email</h2>
                    <p className="text-muted-foreground mb-4">
                        We&apos;ve sent a confirmation link to <strong>{email}</strong>
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Click the link in your email to activate your account and start creating videos.
                    </p>
                    <Button variant="outline" className="mt-6" asChild>
                        <Link href="/login">Back to login</Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-md glass-card border-border/50 relative z-10">
            <CardHeader className="text-center">
                <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
                        <Zap className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold gradient-text">Vidra</span>
                </Link>
                <CardTitle>Create your account</CardTitle>
                <CardDescription>
                    {plan
                        ? `Get started with the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan${annual ? ' (annual)' : ''}`
                        : 'Start creating AI-powered videos today'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="glass-card border-border/50"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="glass-card border-border/50"
                            minLength={6}
                            required
                        />
                        <p className="text-xs text-muted-foreground">At least 6 characters</p>
                    </div>
                    <Button type="submit" className="w-full gradient-primary glow-primary" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating account...
                            </>
                        ) : (
                            <>
                                <Mail className="mr-2 h-4 w-4" />
                                Sign up with Email
                            </>
                        )}
                    </Button>
                </form>

                <div className="relative my-6">
                    <Separator />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
                        or
                    </span>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="text-primary hover:underline font-medium">
                        Sign in
                    </Link>
                </p>

                <p className="text-xs text-muted-foreground text-center mt-4">
                    By signing up, you agree to our{' '}
                    <Link href="/terms" className="underline">Terms</Link> and{' '}
                    <Link href="/privacy" className="underline">Privacy Policy</Link>
                </p>
            </CardContent>
        </Card>
    );
}

export default function SignUpPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 gradient-hero">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            </div>

            <Suspense fallback={
                <Card className="w-full max-w-md glass-card border-border/50">
                    <CardContent className="pt-6 text-center">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto" />
                    </CardContent>
                </Card>
            }>
                <SignUpForm />
            </Suspense>
        </div>
    );
}
