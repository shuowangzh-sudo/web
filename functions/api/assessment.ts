/**
 * Cloudflare Pages Function: POST /api/assessment
 * Receives confidential scholar eligibility assessment form submissions (with optional CV attachment)
 * and forwards them to contact@guicaitalent.com via the Resend HTTP API.
 *
 * Configure these environment variables in Cloudflare Pages -> Settings -> Environment Variables:
 *   RESEND_API_KEY       - Your Resend API key (https://resend.com)
 *   ASSESSMENT_TO_EMAIL  - Destination mailbox (defaults to contact@guicaitalent.com)
 *   ASSESSMENT_FROM_EMAIL - Verified sender address (e.g. advisory@guicaitalent.com)
 *   TURNSTILE_SECRET_KEY - Cloudflare Turnstile Secret Key for server-side verification
 */

interface Env {
  RESEND_API_KEY?: string;
  ASSESSMENT_TO_EMAIL?: string;
  ASSESSMENT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_SUBMIT_INTERVAL_MS = 2000;
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const SPAM_TEST_WORDS = new Set([
  'test',
  'test user',
  'testing',
  'tester',
  'demo',
  'sample',
  'asdf',
  'asdfgh',
  'qwerty',
  'none',
  'n/a',
  'na',
  'null',
  'undefined',
  'foo',
  'bar',
  'baz',
  'xxx',
  'zzz',
  '123',
  '1234',
  '12345',
  '123456',
]);

function isMeaninglessTestValue(value: string): boolean {
  const normalized = value.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return false;
  if (SPAM_TEST_WORDS.has(normalized)) return true;
  if (/^test[\s_-]*(user)?[\s_-]*\d*$/.test(normalized)) return true;
  if (/^(.)\1{2,}$/.test(normalized)) return true;
  return false;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;

  try {
    const formData = await request.formData();

    // 1. Honeypot & submission timing check (silent 200 OK to avoid tipping off bots)
    const honeypot = String(
      formData.get('company_website') || formData.get('website') || ''
    ).trim();
    if (honeypot) {
      return Response.json({ ok: true }, { status: 200 });
    }

    const loadedAtRaw = String(formData.get('formLoadedAt') || '').trim();
    const loadedAt = Number(loadedAtRaw);
    const elapsedMs = Date.now() - loadedAt;
    if (!loadedAtRaw || !Number.isFinite(loadedAt) || elapsedMs < MIN_SUBMIT_INTERVAL_MS) {
      return Response.json({ ok: true }, { status: 200 });
    }

    // 2. Cloudflare Turnstile server-side verification (before Resend)
    if (!env.TURNSTILE_SECRET_KEY) {
      return Response.json(
        {
          error:
            'Security verification is not configured on this environment. Please contact contact@guicaitalent.com directly.',
        },
        { status: 503 }
      );
    }

    const turnstileToken = String(formData.get('cf-turnstile-response') || '').trim();
    if (!turnstileToken) {
      return Response.json(
        { error: 'Please complete the security verification before submitting.' },
        { status: 400 }
      );
    }

    const verifyBody = new URLSearchParams();
    verifyBody.set('secret', env.TURNSTILE_SECRET_KEY);
    verifyBody.set('response', turnstileToken);
    const clientIp = request.headers.get('CF-Connecting-IP');
    if (clientIp) {
      verifyBody.set('remoteip', clientIp);
    }

    const verifyResp = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: verifyBody.toString(),
    });
    const verifyData = (await verifyResp.json().catch(() => null)) as { success?: boolean } | null;
    if (!verifyResp.ok || !verifyData?.success) {
      return Response.json(
        { error: 'Security verification failed. Please refresh and try again.' },
        { status: 403 }
      );
    }

    const fullName = String(formData.get('fullName') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const whatsapp = String(formData.get('whatsapp') || '').trim();
    const country = String(formData.get('country') || '').trim();
    const degree = String(formData.get('degree') || '').trim();
    const discipline = String(formData.get('discipline') || '').trim();
    const mode = String(formData.get('mode') || '').trim();
    const notes = String(formData.get('notes') || '').trim();
    const locale = String(formData.get('locale') || 'en').trim();
    const privacyConsent = String(formData.get('privacyConsent') || '').trim().toLowerCase();

    if (!fullName || !email || !country || !discipline) {
      return Response.json(
        { error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return Response.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (privacyConsent !== 'on' && privacyConsent !== 'true') {
      return Response.json(
        { error: 'Privacy & Data Protection Policy consent is required before submission.' },
        { status: 400 }
      );
    }

    // 3. Basic spam content filter (all three core fields are meaningless test words)
    if (
      isMeaninglessTestValue(fullName) &&
      isMeaninglessTestValue(country) &&
      isMeaninglessTestValue(discipline)
    ) {
      return Response.json({ ok: true }, { status: 200 });
    }

    // Optional CV file validation & encoding
    const attachments: Array<{ filename: string; content: string }> = [];
    const cvField = formData.get('cv');
    if (cvField && typeof cvField === 'object' && 'arrayBuffer' in cvField && cvField.size > 0) {
      const file = cvField as File;
      const lowerName = file.name.toLowerCase();
      const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

      if (!validExt) {
        return Response.json(
          { error: 'Unsupported CV file format. Please upload PDF, DOC, or DOCX.' },
          { status: 400 }
        );
      }

      if (file.size > MAX_CV_BYTES) {
        return Response.json(
          { error: 'CV file exceeds the 5 MB limit.' },
          { status: 400 }
        );
      }

      const buffer = await file.arrayBuffer();
      attachments.push({
        filename: file.name,
        content: arrayBufferToBase64(buffer),
      });
    }

    if (!env.RESEND_API_KEY) {
      return Response.json(
        {
          error:
            'Email delivery is not yet configured on this environment. Please contact contact@guicaitalent.com directly.',
        },
        { status: 503 }
      );
    }

    const toEmail = env.ASSESSMENT_TO_EMAIL || 'contact@guicaitalent.com';
    const fromEmail = env.ASSESSMENT_FROM_EMAIL || 'Guicai Advisory <onboarding@resend.dev>';

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0F172A; max-width: 640px;">
        <h2 style="color: #0F2942; margin-bottom: 16px;">New Scholar Eligibility Assessment (${escapeHtml(locale.toUpperCase())})</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: 600; width: 180px;">Full Name</td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">WhatsApp / Phone</td><td>${escapeHtml(whatsapp || '—')}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Current Country</td><td>${escapeHtml(country)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Degree / Title</td><td>${escapeHtml(degree)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Research Discipline</td><td>${escapeHtml(discipline)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Preferred Mode</td><td>${escapeHtml(mode)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">CV Attached</td><td>${attachments.length > 0 ? escapeHtml(attachments[0].filename) : 'None'}</td></tr>
        </table>
        ${
          notes
            ? `<div style="margin-top: 16px; padding: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
                 <strong>Research Summary / Notes:</strong><br/>
                 <p style="white-space: pre-wrap; margin-top: 6px;">${escapeHtml(notes)}</p>
               </div>`
            : ''
        }
      </div>
    `;

    const resendResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Eligibility Assessment] ${fullName} — ${discipline}`,
        html: htmlBody,
        attachments: attachments.length > 0 ? attachments : undefined,
      }),
    });

    if (!resendResp.ok) {
      return Response.json(
        { error: 'Unable to send notification email right now. Please email contact@guicaitalent.com directly.' },
        { status: 502 }
      );
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json(
      { error: 'Unexpected error while processing your request.' },
      { status: 500 }
    );
  }
};
