'use client';

import { useAuth } from './use-auth';
import { calculateCreditCost } from '@/lib/credits';
import { Duration, AspectRatio, JobType } from '@/types/database';

export function useCredits() {
    const { user, refreshUser } = useAuth();

    const balance = user?.credits_balance ?? 0;

    const canAfford = (
        type: JobType,
        duration: Duration,
        aspectRatio: AspectRatio
    ) => {
        const cost = calculateCreditCost(type, duration, aspectRatio);
        return balance >= cost;
    };

    const getCost = (
        type: JobType,
        duration: Duration,
        aspectRatio: AspectRatio
    ) => {
        return calculateCreditCost(type, duration, aspectRatio);
    };

    return {
        balance,
        canAfford,
        getCost,
        refreshBalance: refreshUser,
    };
}
