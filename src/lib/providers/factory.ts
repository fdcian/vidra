import { VideoProvider } from './interface';
import { MockProvider } from './mock-provider';

export type ProviderName = 'mock';

// Singleton instances
const providers: Record<ProviderName, VideoProvider | null> = {
    mock: null,
};

/**
 * Get a video provider instance by name.
 * Providers are lazily instantiated and cached.
 * 
 * To add a new provider:
 * 1. Implement the VideoProvider interface
 * 2. Add the provider name to ProviderName type
 * 3. Add instantiation logic in the switch statement
 */
export function getProvider(name: ProviderName = 'mock'): VideoProvider {
    if (!providers[name]) {
        switch (name) {
            case 'mock':
                providers[name] = new MockProvider();
                break;
            // Add new providers here:
            // case 'runway':
            //   providers[name] = new RunwayProvider();
            //   break;
            // case 'stability':
            //   providers[name] = new StabilityProvider();
            //   break;
            default:
                throw new Error(`Unknown provider: ${name}`);
        }
    }
    return providers[name]!;
}

/**
 * Get the default provider name from environment or fallback to mock
 */
export function getDefaultProviderName(): ProviderName {
    const envProvider = process.env.VIDEO_PROVIDER as ProviderName | undefined;
    return envProvider || 'mock';
}
