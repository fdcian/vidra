import { JobSettings, JobType, Duration, AspectRatio } from './database';

// API Request Types
export interface CreateJobRequest {
    type: JobType;
    prompt: string;
    imageUrl?: string;
    settings: JobSettings;
}

export interface CheckoutRequest {
    planId: 'starter' | 'creator' | 'pro';
    annual?: boolean;
    couponCode?: string;
}

// API Response Types
export interface ApiResponse<T> {
    data?: T;
    error?: string;
}

export interface JobResponse {
    id: string;
    status: string;
    resultUrl?: string;
    errorMessage?: string;
    creditsCost: number;
}

export interface CheckoutResponse {
    url: string;
}

export interface CreditsBalanceResponse {
    balance: number;
    plan: string;
}

// Provider Types
export interface VideoGenerationSettings {
    duration: Duration;
    aspectRatio: AspectRatio;
    style?: string;
}

export interface ProviderJobStatus {
    status: 'queued' | 'processing' | 'completed' | 'failed';
    resultUrl?: string;
    error?: string;
    progress?: number;
}

// Pricing Types
export interface PlanDetails {
    id: string;
    name: string;
    price: number;
    annualPrice: number;
    credits: number;
    features: string[];
    popular?: boolean;
    stripePriceId: string;
    stripeAnnualPriceId: string;
}

// Style Presets
export interface StylePreset {
    id: string;
    name: string;
    description: string;
    icon: string;
}

// Prompt Helpers
export interface PromptSuggestion {
    category: string;
    suggestions: string[];
}
