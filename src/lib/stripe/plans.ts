import { PlanDetails } from '@/types/api';

export const PLANS: Record<string, PlanDetails> = {
    starter: {
        id: 'starter',
        name: 'Starter',
        price: 12,
        annualPrice: 120, // 2 months free (10 months x $12)
        credits: 300,
        features: [
            '300 credits per month',
            'Text to Video generation',
            'Image to Video generation',
            'Standard quality',
            'Email support',
        ],
        stripePriceId: 'price_starter_monthly',
        stripeAnnualPriceId: 'price_starter_annual',
    },
    creator: {
        id: 'creator',
        name: 'Creator',
        price: 29,
        annualPrice: 290, // 2 months free
        credits: 900,
        features: [
            '900 credits per month',
            'All Starter features',
            'Priority processing',
            'HD quality',
            'Priority support',
        ],
        popular: true,
        stripePriceId: 'price_creator_monthly',
        stripeAnnualPriceId: 'price_creator_annual',
    },
    pro: {
        id: 'pro',
        name: 'Pro',
        price: 59,
        annualPrice: 590, // 2 months free
        credits: 2000,
        features: [
            '2000 credits per month',
            'All Creator features',
            'Ultra HD quality',
            'API access',
            'Dedicated support',
        ],
        stripePriceId: 'price_pro_monthly',
        stripeAnnualPriceId: 'price_pro_annual',
    },
};

export function getPlanByPriceId(priceId: string): PlanDetails | undefined {
    return Object.values(PLANS).find(
        (plan) =>
            plan.stripePriceId === priceId || plan.stripeAnnualPriceId === priceId
    );
}

export function isAnnualPriceId(priceId: string): boolean {
    return Object.values(PLANS).some(
        (plan) => plan.stripeAnnualPriceId === priceId
    );
}
