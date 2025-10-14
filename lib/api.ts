export async function postJSON(path: string, body: any) {
  const api = process.env.API_BASE_URL;
  if (!api) throw new Error('Missing API_BASE_URL');
  const payload = JSON.stringify(body);
  const sig = await hmacSHA256(payload, process.env.HMAC_SECRET!);
  const res = await fetch(`${api}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Signature': sig },
    body: payload
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

async function hmacSHA256(message: string, secret: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}
