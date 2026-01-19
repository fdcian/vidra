'use client';

import { createClient } from '@/lib/supabase/client';
import { Job, JobStatus } from '@/types/database';
import { CreateJobRequest } from '@/types/api';
import { useState, useEffect, useCallback } from 'react';

export function useJobs(userId?: string) {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    const fetchJobs = useCallback(async () => {
        if (!userId) {
            setJobs([]);
            setLoading(false);
            return;
        }

        try {
            const { data, error } = await supabase
                .from('jobs')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setJobs((data || []) as unknown as Job[]);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    }, [userId, supabase]);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    const createJob = async (request: CreateJobRequest): Promise<Job> => {
        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(request),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create job');
        }

        const { data } = await response.json();
        await fetchJobs();
        return data;
    };

    const pollJobStatus = async (jobId: string): Promise<Job | null> => {
        const response = await fetch(`/api/jobs/${jobId}`);
        if (!response.ok) return null;
        const { data } = await response.json();
        return data;
    };

    const getJobsByStatus = (status: JobStatus) => {
        return jobs.filter((job) => job.status === status);
    };

    return {
        jobs,
        loading,
        createJob,
        pollJobStatus,
        getJobsByStatus,
        refreshJobs: fetchJobs,
    };
}
