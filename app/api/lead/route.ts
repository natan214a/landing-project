import { NextResponse } from 'next/server';
import { z } from 'zod';
import rateLimit from 'next-rate-limit';

const limiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 500,
});

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export async function POST(req: Request) {
  try {
    await limiter.check(req, 5, 'CACHE_TOKEN');
    const body = await req.json();
    const parsed = schema.parse(body);

    return NextResponse.json({ success: true, data: parsed }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}