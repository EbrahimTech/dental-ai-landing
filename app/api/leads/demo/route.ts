import { NextRequest, NextResponse } from 'next/server';

function isE164(phone: string) { return /^\+?[1-9]\d{7,14}$/.test(phone.trim()); }
async function hmac(message: string, secret: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2,'0')).join('');
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name = '', phone = '', locale = 'ar', source = 'landing-demo' } = body || {};
  if (!isE164(phone)) return NextResponse.json({ ok: false, error: 'invalid_phone' }, { status: 400 });

  const MOCK = process.env.MOCK_MODE === 'true' || !process.env.API_BASE_URL;
  if (MOCK) {
    console.log('[MOCK] demo lead →', { name, phone, locale, source });
    await new Promise(r => setTimeout(r, 400));
    return NextResponse.json({ ok: true, intent: 'greet', reply: 'mock: message queued', latency_ms: 120 }, { status: 200 });
  }

  try {
    const payload = JSON.stringify({ name, phone, locale, source });
    const sig = await hmac(payload, process.env.HMAC_SECRET || '');
    const api = process.env.API_BASE_URL!;
    const res = await fetch(`${api}/api/leads/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Signature': sig },
      body: payload,
      cache: 'no-store'
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
