import dummyConfig from '../data/dummy-config.json';
import { Redis } from '@upstash/redis';
import { type SiteConfig } from '@/lib/schema';

// Only instantiate Redis if the token is available
let redis: Redis | null = null;
try {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    redis = new Redis({
      url: process.env.KV_REST_API_URL,
      token: process.env.KV_REST_API_TOKEN,
    });
  }
} catch (e) {
  console.warn("Upstash Redis (Vercel KV) is not fully configured.");
}

export async function getConfig(): Promise<SiteConfig> {
  if (redis) {
    try {
      const config = await redis.get<SiteConfig>('site-config-v2');
      if (config) {
        return config;
      }
    } catch (e) {
      console.error("Failed to fetch config from Upstash. Falling back to dummy data.", e);
    }
  }

  // Fallback to local dummy data if Redis isn't configured or data is missing
  return dummyConfig as unknown as SiteConfig;
}
