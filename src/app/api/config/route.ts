import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { SiteConfigSchema } from '@/lib/schema';
import dummyConfig from '@/data/dummy-config.json';

// Initialize Redis client using Vercel KV environment variables
const redis = new Redis({
    url: process.env.KV_REST_API_URL || '',
    token: process.env.KV_REST_API_TOKEN || '',
});
const CONFIG_KEY = 'site-config-v2';

export async function GET() {
    try {
        // Try to get config from Upstash Redis
        const config = await redis.get(CONFIG_KEY);

        if (config) {
            return NextResponse.json(config);
        }

        // If no config found in Redis, return the default dummy config and possibly initialize it
        return NextResponse.json(dummyConfig);

    } catch (error) {
        console.error('Error fetching config from Upstash Redis:', error);
        // Fallback to dummy config so the site doesn't break
        return NextResponse.json(dummyConfig);
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();

        // Validate request body against our Zod schema
        const validationResult = SiteConfigSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json(
                { error: 'Invalid configuration data', details: validationResult.error.format() },
                { status: 400 }
            );
        }

        // Save the valid data to Upstash Redis
        // We stringify the validated data to ensure it's clean
        await redis.set(CONFIG_KEY, JSON.stringify(validationResult.data));

        return NextResponse.json({ success: true, message: 'Configuration updated successfully' });

    } catch (error) {
        console.error('Error updating config in Upstash Redis:', error);
        return NextResponse.json(
            { error: 'Failed to update configuration' },
            { status: 500 }
        );
    }
}
