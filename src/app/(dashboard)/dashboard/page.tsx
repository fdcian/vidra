'use client';

import { Navbar } from '@/components/layout/navbar';
import { Sidebar } from '@/components/layout/sidebar';
import { JobHistory } from '@/components/dashboard/job-history';
import { CreditsDisplay } from '@/components/dashboard/credits-display';
import { useAuth } from '@/hooks/use-auth';
import { useJobs } from '@/hooks/use-jobs';
import { PLANS } from '@/lib/stripe/plans';
import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
    const { user, signOut } = useAuth();
    const { jobs, loading } = useJobs(user?.id);

    const plan = user?.plan || 'free';
    const planDetails = PLANS[plan as keyof typeof PLANS];
    const monthlyCredits = planDetails?.credits || 0;

    const handleDownload = (url: string) => {
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar user={user} onSignOut={signOut} />
            <Sidebar credits={user?.credits_balance} />

            <main className="lg:pl-64 pt-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <LayoutDashboard className="w-6 h-6 text-primary" />
                            Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            View your generation history and manage credits
                        </p>
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <CreditsDisplay
                            balance={user?.credits_balance ?? 0}
                            plan={plan}
                            monthlyCredits={monthlyCredits}
                        />

                        <div className="glass-card rounded-xl p-6 col-span-2">
                            <h3 className="font-semibold mb-4">Quick Stats</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <p className="text-2xl font-bold gradient-text">{jobs.length}</p>
                                    <p className="text-sm text-muted-foreground">Total Videos</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold gradient-text">
                                        {jobs.filter((j) => j.status === 'completed').length}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Completed</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold gradient-text">
                                        {jobs.reduce((acc, j) => acc + j.credits_cost, 0)}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Credits Used</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Job history */}
                    <JobHistory
                        jobs={jobs}
                        loading={loading}
                        onDownload={handleDownload}
                    />
                </div>
            </main>
        </div>
    );
}
