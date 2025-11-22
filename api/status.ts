import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
    const regions = ['sin1', 'hnd1', 'sfo1', 'iad1'];
    const randomRegion = regions[Math.floor(Math.random() * regions.length)];

    res.status(200).json({
        status: 'ONLINE',
        region: randomRegion.toUpperCase(),
        timestamp: Date.now(),
        latency: Math.floor(Math.random() * 20) + 5 // Simulated latency
    });
}
