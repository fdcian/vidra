/* eslint-disable @typescript-eslint/no-explicit-any */
export type Plan = 'free' | 'starter' | 'creator' | 'pro';
export type JobType = 'text2video' | 'image2video';
export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';
export type TransactionType = 'purchase' | 'spend' | 'refund' | 'subscription';
export type AspectRatio = '16:9' | '9:16' | '1:1';
export type Duration = 5 | 10 | 15;

export interface User {
  id: string;
  email: string;
  plan: Plan;
  credits_balance: number;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  user_id: string;
  type: JobType;
  prompt: string;
  image_url: string | null;
  settings: JobSettings;
  status: JobStatus;
  provider: string | null;
  provider_job_id: string | null;
  credits_cost: number;
  result_url: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface JobSettings {
  duration: Duration;
  aspectRatio: AspectRatio;
  style?: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  credits: number;
  description: string | null;
  stripe_payment_intent_id: string | null;
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount_percent: number;
  valid_until: string | null;
  max_uses: number | null;
  current_uses: number;
  first_month_only: boolean;
  created_at: string;
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          plan: string;
          credits_balance: number;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          plan?: string;
          credits_balance?: number;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          plan?: string;
          credits_balance?: number;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      jobs: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          prompt: string;
          image_url: string | null;
          settings: Json;
          status: string;
          provider: string | null;
          provider_job_id: string | null;
          credits_cost: number;
          result_url: string | null;
          error_message: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          prompt: string;
          image_url?: string | null;
          settings?: Json;
          status?: string;
          provider?: string | null;
          provider_job_id?: string | null;
          credits_cost: number;
          result_url?: string | null;
          error_message?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          type?: string;
          prompt?: string;
          image_url?: string | null;
          settings?: Json;
          status?: string;
          provider?: string | null;
          provider_job_id?: string | null;
          credits_cost?: number;
          result_url?: string | null;
          error_message?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          credits: number;
          description: string | null;
          stripe_payment_intent_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          credits: number;
          description?: string | null;
          stripe_payment_intent_id?: string | null;
          created_at?: string;
        };
        Update: {
          type?: string;
          credits?: number;
          description?: string | null;
        };
        Relationships: [];
      };
      coupons: {
        Row: {
          id: string;
          code: string;
          discount_percent: number;
          valid_until: string | null;
          max_uses: number | null;
          current_uses: number;
          first_month_only: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          discount_percent: number;
          valid_until?: string | null;
          max_uses?: number | null;
          current_uses?: number;
          first_month_only?: boolean;
          created_at?: string;
        };
        Update: {
          current_uses?: number;
          valid_until?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
