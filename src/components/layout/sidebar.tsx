'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sparkles, LayoutDashboard, User, CreditCard, Zap } from 'lucide-react';

const sidebarLinks = [
    { href: '/generate', label: 'Generate', icon: Sparkles },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/account', label: 'Account', icon: User },
    { href: '/pricing', label: 'Upgrade', icon: CreditCard },
];

interface SidebarProps {
    credits?: number;
}

export function Sidebar({ credits = 0 }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:flex flex-col w-64 h-[calc(100vh-4rem)] fixed left-0 top-16 border-r border-border/50 bg-sidebar">
            <div className="flex-1 py-6 px-4">
                <nav className="space-y-1">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                                    isActive
                                        ? 'bg-primary/10 text-primary glow-primary/20'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                                )}
                            >
                                <Icon className="w-5 h-5" />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Credits Card */}
            <div className="p-4">
                <div className="glass-card rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Available Credits</p>
                            <p className="text-lg font-bold gradient-text">{credits}</p>
                        </div>
                    </div>
                    <Link
                        href="/pricing"
                        className="block w-full text-center py-2 px-4 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                    >
                        Get More Credits
                    </Link>
                </div>
            </div>
        </aside>
    );
}
