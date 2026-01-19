import { Duration, AspectRatio, JobType } from '@/types/database';

// Credit costs based on job type, duration, and aspect ratio
export const CREDIT_COSTS: Record<JobType, Record<Duration, Record<AspectRatio, number>>> = {
    text2video: {
        5: { '16:9': 10, '9:16': 10, '1:1': 8 },
        10: { '16:9': 18, '9:16': 18, '1:1': 15 },
        15: { '16:9': 25, '9:16': 25, '1:1': 22 },
    },
    image2video: {
        5: { '16:9': 12, '9:16': 12, '1:1': 10 },
        10: { '16:9': 22, '9:16': 22, '1:1': 18 },
        15: { '16:9': 30, '9:16': 30, '1:1': 26 },
    },
};

export function calculateCreditCost(
    type: JobType,
    duration: Duration,
    aspectRatio: AspectRatio
): number {
    return CREDIT_COSTS[type][duration][aspectRatio];
}

export function hasEnoughCredits(balance: number, cost: number): boolean {
    return balance >= cost;
}

// Style presets for video generation
export const STYLE_PRESETS = [
    { id: 'cinematic', name: 'Cinematic', description: 'Film-like quality with dramatic lighting' },
    { id: 'anime', name: 'Anime', description: 'Japanese animation style' },
    { id: 'realistic', name: 'Realistic', description: 'Photorealistic rendering' },
    { id: 'abstract', name: 'Abstract', description: 'Artistic and experimental' },
    { id: '3d-render', name: '3D Render', description: 'High-quality 3D graphics' },
    { id: 'watercolor', name: 'Watercolor', description: 'Painted watercolor effect' },
    { id: 'noir', name: 'Film Noir', description: 'Black and white classic style' },
    { id: 'fantasy', name: 'Fantasy', description: 'Magical and ethereal aesthetics' },
];

// Prompt helper suggestions
export const PROMPT_HELPERS = {
    cameraMovement: [
        'dolly in',
        'dolly out',
        'pan left',
        'pan right',
        'tilt up',
        'tilt down',
        'tracking shot',
        'crane shot',
        'steady cam',
        'handheld',
        'zoom in slowly',
        'zoom out dramatically',
        'orbit around subject',
        'first person view',
    ],
    lighting: [
        'golden hour',
        'blue hour',
        'harsh sunlight',
        'soft diffused',
        'neon lights',
        'volumetric fog',
        'backlighting',
        'rim lighting',
        'silhouette',
        'chiaroscuro',
        'high key',
        'low key',
        'candlelight',
        'moonlight',
    ],
    mood: [
        'epic',
        'serene',
        'mysterious',
        'joyful',
        'melancholic',
        'tense',
        'romantic',
        'nostalgic',
        'futuristic',
        'dreamlike',
        'dramatic',
        'peaceful',
        'energetic',
        'haunting',
    ],
    quality: [
        '4K',
        '8K',
        'high detail',
        'photorealistic',
        'ultra sharp',
        'film grain',
        'anamorphic',
        'depth of field',
        'motion blur',
        'HDR',
    ],
};
