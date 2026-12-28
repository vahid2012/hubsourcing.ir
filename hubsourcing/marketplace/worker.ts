export interface Env {
  DB: D1Database;
  ADMIN_TOKEN: string;
  ADMIN_WHATSAPP_NUMBER?: string;
  TURNSTILE_SECRET?: string;
  RATE_LIMIT_SECRET?: string;
  ALLOWED_ORIGIN?: string;
}

const json = (data: unknown, status = 200, origin = '*') =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'vary': 'Origin', 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS', 'access-control-allow-headers': 'Content-Type,Authorization' } });

const clean = (v: unknown, max: number) => typeof v === 'string' ? v.trim().slice(0, max) : '';
const validEmail = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const allowedType = (v: string) => v === 'buy' || v === 'sell';

async function verifyTurnstile(token: string, secret: string, ip: string) {
  const body = new FormData(); body.set('secret', secret); body.set('response', token); if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const result = await res.json() as { success?: boolean; hostname?: string; action?: string };
  return result.success === true && ['hubsourcing.ir', 'www.hubsourcing.ir'].includes(result.hostname || '') && result.action === 'listing_submit';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowedOrigins = (env.ALLOWED_ORIGIN || url.origin).split(',').map((value) => value.trim()).filter(Boolean);
    const allowedOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0] || url.origin;
    if (origin && !allowedOrigins.includes(origin)) return json({ error: 'Origin not allowed.' }, 403, allowedOrigin);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': allowedOrigin, 'vary': 'Origin', 'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS', 'access-control-allow-headers': 'Content-Type,Authorization', 'access-control-max-age': '86400' } });

    if (url.pathname === '/api/listings' && request.method === 'GET') {
      const { results } = await env.DB.prepare("SELECT id, listing_type, supplier_type, category, title, description, quantity, unit, country, city, location, price_terms, locale, created_at FROM listings WHERE status = 'approved' ORDER BY created_at DESC LIMIT 100").all();
      return json({ listings: results }, 200, allowedOrigin);
    }

    if (url.pathname === '/api/listings' && request.method === 'POST') {
      if (!request.headers.get('content-type')?.includes('application/json')) return json({ error: 'JSON required.' }, 415, allowedOrigin);
      const clientIp = request.headers.get('CF-Connecting-IP') || '';
      if (!clientIp) return json({ error: 'Unable to verify request source.' }, 400, allowedOrigin);
      if (!env.RATE_LIMIT_SECRET) return json({ error: 'Submission protection is not configured yet.' }, 503, allowedOrigin);
      const rateKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.RATE_LIMIT_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const ipDigest = await crypto.subtle.sign('HMAC', rateKey, new TextEncoder().encode(clientIp));
      const ipHash = Array.from(new Uint8Array(ipDigest), byte => byte.toString(16).padStart(2, '0')).join('');
      const windowStart = Math.floor(Date.now() / 60000);
      const rate = await env.DB.prepare('INSERT INTO submission_rate_limits (ip_hash, window_start, request_count) VALUES (?, ?, 1) ON CONFLICT(ip_hash, window_start) DO UPDATE SET request_count = request_count + 1 RETURNING request_count').bind(ipHash, windowStart).first<{ request_count: number }>();
      if ((rate?.request_count || 0) > 5) return json({ error: 'Too many submissions. Please try again in a minute.' }, 429, allowedOrigin);
      if (windowStart % 10 === 0) await env.DB.prepare('DELETE FROM submission_rate_limits WHERE window_start < ?').bind(windowStart - 1440).run();
      let body: Record<string, unknown>;
      try { body = await request.json() as Record<string, unknown>; } catch { return json({ error: 'Invalid JSON.' }, 400, allowedOrigin); }
      if (!env.TURNSTILE_SECRET) return json({ error: 'Submission protection is not configured yet.' }, 503, allowedOrigin);
      if (clean(body.website, 200)) return json({ ok: true }, 202, allowedOrigin);
      const listing_type = clean(body.listing_type, 8), category = clean(body.category, 100);
      const title = clean(body.title, 140), description = clean(body.description, 5000);
      const supplier_type = clean(body.supplier_type, 20), country = clean(body.country, 80), city = clean(body.city, 100);
      const location = [city, country].filter(Boolean).join(', ');
      const contact_name = clean(body.contact_name, 120), phone = clean(body.phone, 30), whatsapp_phone = clean(body.whatsapp_phone, 30), email = clean(body.email, 160);
      if (!allowedType(listing_type) || !category || title.length < 5 || description.length < 30 || !contact_name || phone.length < 7 || whatsapp_phone.replace(/\D/g, '').length < 8 || !country || !city || (listing_type === 'sell' && !['supplier', 'manufacturer'].includes(supplier_type)) || (listing_type === 'buy' && supplier_type) || !validEmail(email)) return json({ error: 'Please check the required fields.' }, 422, allowedOrigin);
      const token = clean(body.turnstileToken, 2048);
      if (!token || !await verifyTurnstile(token, env.TURNSTILE_SECRET, request.headers.get('CF-Connecting-IP') || '')) return json({ error: 'Security verification failed.' }, 403, allowedOrigin);
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO listings (id, listing_type, supplier_type, category, title, description, quantity, unit, country, city, location, price_terms, contact_name, company, phone, whatsapp_phone, email, locale, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')")
        .bind(id, listing_type, supplier_type || null, category, title, description, clean(body.quantity, 100), clean(body.unit, 40), country, city, location, clean(body.price_terms, 160), contact_name, clean(body.company, 160), phone, whatsapp_phone, email, clean(body.locale, 2) === 'en' ? 'en' : 'fa').run();
      await env.DB.prepare("INSERT INTO listing_events (listing_id, event_type) VALUES (?, 'submitted')").bind(id).run();
      const adminNumber = (env.ADMIN_WHATSAPP_NUMBER || '').replace(/\D/g, '');
      const summary = [
        'درخواست آگهی جدید در هاب‌سورسینگ',
        'کد پیگیری: ' + id,
        'نوع: ' + (listing_type === 'buy' ? 'درخواست خرید' : 'پیشنهاد فروش'),
        'نقش فروشنده: ' + (supplier_type === 'manufacturer' ? 'تولیدکننده مستقیم' : supplier_type === 'supplier' ? 'تأمین‌کننده / بازرگان' : '—'),
        'موقعیت: ' + location,
        'عنوان: ' + title,
        'نام متقاضی: ' + contact_name,
        'تلفن: ' + phone,
        'واتساپ متقاضی: ' + whatsapp_phone,
        'شرکت: ' + clean(body.company, 160),
        'لطفاً آگهی را در پنل مدیریت بررسی کنید.'
      ].join('\n');
      const adminWhatsAppUrl = adminNumber ? 'https://wa.me/' + adminNumber + '?text=' + encodeURIComponent(summary) : null;
      return json({ ok: true, id, status: 'pending', adminWhatsAppUrl }, 201, allowedOrigin);
    }

    if (url.pathname.startsWith('/api/admin/listings')) {
      const auth = request.headers.get('Authorization') || '';
      if (!env.ADMIN_TOKEN || auth !== `Bearer ${env.ADMIN_TOKEN}`) return json({ error: 'Unauthorized.' }, 401, allowedOrigin);
      if (url.pathname === '/api/admin/listings' && request.method === 'GET') {
        const status = clean(url.searchParams.get('status') || 'pending', 16);
        const { results } = await env.DB.prepare('SELECT * FROM listings WHERE status = ? ORDER BY created_at ASC LIMIT 200').bind(status).all();
        return json({ listings: results }, 200, allowedOrigin);
      }
      const match = url.pathname.match(/^\/api\/admin\/listings\/([0-9a-f-]{36})$/i);
      if (match && request.method === 'PATCH') {
        let body: Record<string, unknown>; try { body = await request.json() as Record<string, unknown>; } catch { return json({ error: 'Invalid JSON.' }, 400, allowedOrigin); }
        const status = clean(body.status, 16), note = clean(body.reviewer_note, 1000);
        if (!['approved', 'rejected', 'archived'].includes(status)) return json({ error: 'Invalid review status.' }, 422, allowedOrigin);
        const title = body.title === undefined ? null : clean(body.title, 140);
        const description = body.description === undefined ? null : clean(body.description, 5000);
        if (title !== null && title.length < 5) return json({ error: 'عنوان آگهی باید حداقل ۵ کاراکتر باشد.' }, 422, allowedOrigin);
        if (description !== null && description.length < 30) return json({ error: 'توضیحات آگهی باید حداقل ۳۰ کاراکتر باشد.' }, 422, allowedOrigin);
        const result = await env.DB.prepare("UPDATE listings SET status = ?, title = COALESCE(?, title), description = COALESCE(?, description), reviewed_at = CURRENT_TIMESTAMP, reviewer_note = ? WHERE id = ? AND status IN ('pending', 'approved')").bind(status, title, description, note, match[1]).run();
        if (!result.meta.changes) return json({ error: 'Listing not found or cannot be updated.' }, 404, allowedOrigin);
        await env.DB.prepare('INSERT INTO listing_events (listing_id, event_type, note, actor) VALUES (?, ?, ?, ?)').bind(match[1], status === 'approved' ? (title || description ? 'updated' : status) : status, note, 'admin').run();
        return json({ ok: true, id: match[1], status }, 200, allowedOrigin);
      }
    }
    return json({ error: 'Not found.' }, 404, allowedOrigin);
  }
};
