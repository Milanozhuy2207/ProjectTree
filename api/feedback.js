import crypto from 'node:crypto';
import { get, list, put } from '@vercel/blob';
import { metric } from '@vercel/functions';

const PREFIX = 'feedback/';
const MAX_ITEMS = 200;

export async function GET() {
  const startedAt = performance.now();
  try {
    const { blobs } = await list({ prefix: PREFIX, limit: MAX_ITEMS });

    // Sort newest first by pathname (prefixed with timestamp)
    const sorted = [...blobs].sort((a, b) => b.pathname.localeCompare(a.pathname));

    const items = (
      await Promise.all(
        sorted.map(async (blob) => {
          try {
            const res = await get(blob.pathname, { access: 'private' });
            if (!res || res.statusCode !== 200 || !res.stream) return null;
            const text = await new Response(res.stream).text();
            return JSON.parse(text);
          } catch (err) {
            console.error('Failed reading feedback blob:', blob.pathname, err);
            return null;
          }
        })
      )
    ).filter(Boolean);

    metric('feedback.listed', 1, { outcome: 'success' });
    metric('feedback.list_duration_ms', performance.now() - startedAt, { outcome: 'success' });

    return Response.json(
      { items },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (error) {
    console.error('GET /api/feedback failed:', error);
    metric('feedback.listed', 1, { outcome: 'error' });
    metric('feedback.list_duration_ms', performance.now() - startedAt, { outcome: 'error' });
    return Response.json(
      { error: 'Failed to load feedback' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    const body = await request.json();
    const parent = String(body?.parent ?? '').trim().slice(0, 120);
    const topic = String(body?.topic ?? '').trim().slice(0, 200);
    const message = String(body?.message ?? '').trim().slice(0, 2000);
    const rawRating = Number(body?.rating);
    const rating = Number.isFinite(rawRating) ? Math.min(5, Math.max(1, Math.round(rawRating))) : 5;

    if (!parent || !message) {
      metric('feedback.submitted', 1, { outcome: 'invalid' });
      return Response.json(
        { error: 'Parent name and message are required' },
        { status: 400 }
      );
    }

    const now = Date.now();
    const id = `${now}-${crypto.randomBytes(4).toString('hex')}`;
    const item = {
      id,
      parent,
      topic,
      rating,
      message,
      createdAt: new Date(now).toISOString(),
    };

    await put(`${PREFIX}${id}.json`, JSON.stringify(item), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
    });

    metric('feedback.submitted', 1, { outcome: 'success' });
    metric('feedback.submit_duration_ms', performance.now() - startedAt, { outcome: 'success' });

    return Response.json(
      { item },
      {
        status: 201,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (error) {
    console.error('POST /api/feedback failed:', error);
    metric('feedback.submitted', 1, { outcome: 'error' });
    metric('feedback.submit_duration_ms', performance.now() - startedAt, { outcome: 'error' });
    return Response.json(
      { error: 'Failed to save feedback' },
      { status: 500 }
    );
  }
}
