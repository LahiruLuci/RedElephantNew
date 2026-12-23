/**
 * ============================================================
 * RED ELEPHANT TRAVELS — Secure Email API Route
 * ============================================================
 * File: src/app/api/contact/route.ts
 *
 * This is an App Router API route (Next.js 13+).
 * ALL Resend API keys stay here — the frontend never sees them.
 *
 * Handles multiple form types:
 *  - 'contact'   → Contact page form
 *  - 'enquiry'   → Homepage CTA / Enquiry form
 *  - 'wellness'  → Wellness page enquiry
 *  - 'wedding'   → Weddings page enquiry
 * ============================================================
 */

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

import { createHash } from 'node:crypto';
import { parseEnquiry, validEmail } from './validation';

function sanitize(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// ── Shared brand colors for HTML emails ──
const BRAND = {
  dark: '#0A0705',
  cream: '#F8F5F0',
  gold: '#C9A96E',
  crimson: '#C41E3A',
  muted: '#8A8074',
  white: '#FFFFFF',
};

/**
 * Wraps any email body in a consistent branded outer shell.
 */

function emailShell(bodyHtml: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Red Elephant Travels</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.cream};font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.cream};padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${BRAND.white};border-radius:12px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.08);">
          <!-- Header Band -->
          <tr>
            <td style="background:linear-gradient(135deg,${BRAND.dark} 0%,#3A0A14 100%);padding:32px 40px;text-align:center;">
              <div style="display:inline-block;border:1px solid ${BRAND.gold}44;padding:4px 20px;margin-bottom:16px;">
                <span style="font-family:Georgia,serif;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:${BRAND.gold};">Red Elephant Travels</span>
              </div>
              <div style="width:40px;height:1px;background:${BRAND.gold};margin:0 auto;"></div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;"> 
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:${BRAND.dark};padding:24px 40px;text-align:center;">
              <p style="margin:0 0 8px;font-size:12px;color:${BRAND.gold};letter-spacing:2px;text-transform:uppercase;">Red Elephant Travels &amp; Tours</p>
              <p style="margin:0 0 4px;font-size:11px;color:rgba(255,255,255,0.4);">50/5 Rajamahavihara Road, Mirihana, Kotte, Sri Lanka</p>
              <p style="margin:0 0 4px;font-size:11px;color:rgba(255,255,255,0.4);">+94 77 315 71 71 &nbsp;|&nbsp; redelephant.trv@gmail.com</p>
              <p style="margin:12px 0 0;font-size:10px;color:rgba(255,255,255,0.2);">© ${new Date().getFullYear()} Red Elephant Travels. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * ── ADMIN email templates ──
 * One per form type so the admin sees exactly what was submitted.
 */
function buildAdminEmail(type: string, fields: Record<string, string>): string {
  const row = (label: string, value: string) =>
    value
      ? `<tr>
                 <td style="padding:10px 16px;font-size:13px;font-family:Georgia,serif;color:${BRAND.muted};text-transform:uppercase;letter-spacing:1px;width:140px;vertical-align:top;">${label}</td>
                 <td style="padding:10px 16px;font-size:14px;font-family:Georgia,serif;color:${BRAND.dark};border-bottom:1px solid #f0ede8;">${sanitize(value)}</td>
               </tr>`
      : '';

  const typeLabel: Record<string, string> = {
    contact: 'Contact Page Enquiry',
    enquiry: 'Travel Enquiry (CTA Form)',
    wellness: 'Wellness Retreat Enquiry',
    wedding: 'Wedding & Events Enquiry',
  };

  const tableRows = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => row(k.replace(/_/g, ' '), v))
    .join('');

  const body = `
      <h2 style="font-family:Georgia,serif;font-size:22px;font-weight:400;color:${BRAND.dark};margin:0 0 6px;">New ${typeLabel[type] || 'Form'} Received</h2>

      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #f0ede8;border-radius:8px;overflow:hidden;margin-bottom:30px;">
        ${tableRows}
      </table>

      <div style="background:${BRAND.cream};border-left:3px solid ${BRAND.gold};padding:16px 20px;border-radius:0 8px 8px 0;">
        <p style="margin:0;font-size:13px;color:${BRAND.muted};">Reply directly to this email or contact the client at <a href="mailto:${sanitize(fields['Email'] || fields['email'])}" style="color:${BRAND.crimson};">${sanitize(fields['Email'] || fields['email'])}</a></p>
      </div>`;

  return emailShell(body);
}

/**
 * ── USER confirmation email ──
 * Friendly, branded, and personalised.
 */
function buildUserEmail(name: string, formType: string): string {
  const messages: Record<string, { subject: string; heading: string; body: string }> = {
    contact: {
      subject: 'We received your message — Red Elephant Travels',
      heading: 'Thank You for Getting in Touch',
      body: 'We\'ve received your message and our travel experts will get back to you within 24 hours to discuss how we can craft your perfect Sri Lanka journey.',
    },
    enquiry: {
      subject: 'Your Sri Lanka Enquiry — Red Elephant Travels',
      heading: 'Your Enquiry Has Been Sent ✓',
      body: 'Thank you for choosing Red Elephant Travels! Our expert travel designers have received your enquiry and will be in touch within 24 hours to start building your bespoke itinerary.',
    },
    wellness: {
      subject: 'Your Wellness Journey Begins — Red Elephant Travels',
      heading: 'Your Wellness Enquiry is Confirmed',
      body: 'Our wellness concierge has received your enquiry and will contact you within 24 hours to personalise your sanctuary experience. Your journey to inner stillness starts here.',
    },
    wedding: {
      subject: 'Your Wedding Enquiry — Red Elephant Travels',
      heading: 'We\'ve Received Your Wedding Enquiry',
      body: 'Every grand love story begins with a single conversation. Our dedicated wedding concierge has received your enquiry and will be in touch within 24 hours to begin crafting your perfect celebration.',
    },
  };

  const msg = messages[formType] || messages.contact;
  const firstName = name.split(' ')[0] || 'there';

  const body = `
      <h2 style="font-family:Georgia,serif;font-size:26px;font-weight:400;color:${BRAND.dark};margin:0 0 10px;">${msg.heading}</h2>
      <p style="margin:0 0 28px;font-size:16px;color:${BRAND.muted};">Dear ${sanitize(firstName)},</p>

      <p style="font-size:15px;line-height:1.8;color:#4A4745;margin:0 0 28px;">${msg.body}</p>

      <!-- What Happens Next -->
      <div style="background:${BRAND.cream};border-radius:10px;padding:28px;margin-bottom:32px;">
        <p style="font-family:Georgia,serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${BRAND.gold};margin:0 0 20px;">What Happens Next</p>
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:8px 0;font-size:14px;color:#4A4745;vertical-align:top;">
              <span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:${BRAND.dark};color:${BRAND.gold};text-align:center;line-height:28px;font-size:12px;margin-right:12px;">1</span>
              Our team reviews your enquiry within a few hours
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:14px;color:#4A4745;vertical-align:top;">
              <span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:${BRAND.dark};color:${BRAND.gold};text-align:center;line-height:28px;font-size:12px;margin-right:12px;">2</span>
              A personal travel expert will contact you within 24 hours
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:14px;color:#4A4745;vertical-align:top;">
              <span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:${BRAND.dark};color:${BRAND.gold};text-align:center;line-height:28px;font-size:12px;margin-right:12px;">3</span>
              We craft a completely bespoke itinerary just for you
            </td>
          </tr>
        </table>
      </div>

      <!-- Contact Details -->
      <div style="border-top:1px solid #f0ede8;padding-top:28px;">
        <p style="font-family:Georgia,serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${BRAND.gold};margin:0 0 16px;">Need Immediate Assistance?</p>
        <p style="margin:0 0 8px;font-size:14px;color:#4A4745;">📞 <a href="tel:+94773157171" style="color:${BRAND.crimson};text-decoration:none;">+94 77 315 71 71</a></p>
        <p style="margin:0 0 8px;font-size:14px;color:#4A4745;">✉ <a href="mailto:redelephant.trv@gmail.com" style="color:${BRAND.crimson};text-decoration:none;">redelephant.trv@gmail.com</a></p>
        <p style="margin:0;font-size:14px;color:#4A4745;">🌐 <a href="https://www.redelephantsrilanka.com" style="color:${BRAND.crimson};text-decoration:none;">www.redelephantsrilanka.com</a></p>
      </div>`;

  return emailShell(body);
}

// ============================================================
// POST Handler — main entry point for all form submissions
// ============================================================
const sender = 'Red Elephant Sri Lanka <noreply@redelephantsrilanka.com>';
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const unavailable = () => fail('We could not confirm receipt. Please retry or contact us on WhatsApp.', 503);

// A small per-instance backstop for repeated requests. Resend keys also cover cross-instance retries.
const attempts = new Map<string, number[]>();
function tooMany(email: string, now: number) {
  const key = createHash('sha256').update(email.toLowerCase()).digest('hex');
  const recent = (attempts.get(key) ?? []).filter(time => now - time < 60_000);
  if (recent.length >= 5) return true;
  if (attempts.size >= 2000) attempts.delete(attempts.keys().next().value!);
  attempts.set(key, [...recent, now]);
  return false;
}

export async function POST(request: NextRequest) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return fail('JSON required.', 415);
  }
  const limit = 32_768;
  if (Number(request.headers.get('content-length')) > limit) return fail('Form too large.', 413);
  let input: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > limit) return fail('Form too large.', 413);
    input = JSON.parse(raw);
  } catch {
    return fail('Invalid JSON.', 400);
  }
  const parsed = parseEnquiry(input);
  if (typeof parsed === 'string') return fail(parsed, 422);
  const { formType, fields } = parsed;
  const { Name: name, Email: email } = fields;
  const recipient = process.env.ADMIN_EMAIL?.trim();
  const key = process.env.RESEND_API_KEY?.trim();
  if (!recipient || !validEmail(recipient) || !key) {
    console.error('Enquiry mail configuration incomplete');
    return unavailable();
  }
  const now = Date.now();
  if (tooMany(email, now)) return fail('Please wait a minute before trying again.', 429);
  const token = request.headers.get('Idempotency-Key');
  if (token && !/^[a-zA-Z0-9-]{16,80}$/.test(token)) return fail('Invalid request identifier.', 400);
  const id = createHash('sha256').update(JSON.stringify([token || Math.floor(now / 300000), parsed])).digest('hex');
  const resend = new Resend(key);
  const titles = { contact: 'Contact', enquiry: 'Travel', wedding: 'Wedding', wellness: 'Wellness' };
  try {
    const result = await resend.emails.send({
      from: sender, to: [recipient], replyTo: email,
      subject: 'New ' + titles[formType] + ' enquiry from ' + name,
      html: buildAdminEmail(formType, fields),
    }, { idempotencyKey: 'company/' + id });
    if (result.error || !result.data?.id) throw new Error('Mail rejected');
  } catch {
    console.error('Company notification failed', formType);
    return unavailable();
  }
  // Never invite a duplicate submission after the company notification was accepted.
  try {
    const result = await resend.emails.send({
      from: sender, to: [email], replyTo: recipient,
      subject: 'We received your enquiry — Red Elephant Travels',
      html: buildUserEmail(name, formType),
    }, { idempotencyKey: 'traveller/' + id });
    if (result.error || !result.data?.id) throw new Error('Mail rejected');
  } catch {
    console.warn('Traveller confirmation failed', formType);
  }
  return NextResponse.json({ success: true });
}
