import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { business } from "@/data/business";

let transporter: Transporter | null = null;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  if (!transporter) {
    const port = Number(SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type Row = [label: string, value: string];

function layout(title: string, intro: string, rows: Row[]) {
  const body = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #eee;font-weight:700;color:#101110;vertical-align:top;width:180px">${escapeHtml(k)}</td><td style="padding:10px 12px;border-bottom:1px solid #eee;color:#202020;white-space:pre-wrap">${escapeHtml(v || "-")}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#F8F7F4;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#fff">
<tr><td style="background:#101110;padding:20px 24px;border-bottom:4px solid #F47721"><span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:.5px">ALL DAT <span style="color:#F47721">JUNK</span></span></td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 8px;font-size:20px;color:#101110">${escapeHtml(title)}</h1><p style="margin:0 0 16px;color:#444;line-height:1.5">${escapeHtml(intro)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">${body}</table></td></tr>
<tr><td style="padding:16px 24px;background:#101110;color:#bbb;font-size:12px">${escapeHtml(business.name)} &middot; ${escapeHtml(business.phoneDisplay)} &middot; ${escapeHtml(business.serviceAreaShort)}</td></tr>
</table></body></html>`;
}

function textVersion(title: string, intro: string, rows: Row[]) {
  return `${title}\n\n${intro}\n\n${rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n")}`;
}

type SendArgs = { to: string; subject: string; title: string; intro: string; rows: Row[]; replyTo?: string };

/**
 * Sends an email. Never throws: returns false and logs a safe message on failure,
 * so a saved submission is never lost because of an email problem.
 */
export async function sendMail({ to, subject, title, intro, rows, replyTo }: SendArgs) {
  const t = getTransporter();
  if (!t) {
    console.warn("[mailer] SMTP is not configured; email skipped.");
    return false;
  }
  try {
    await t.sendMail({
      from: `"${business.name} Website" <${process.env.SMTP_USER}>`,
      to,
      replyTo,
      subject,
      html: layout(title, intro, rows),
      text: textVersion(title, intro, rows),
    });
    return true;
  } catch (err) {
    const code = (err as { code?: string })?.code ?? "UNKNOWN";
    console.error(`[mailer] Email delivery failed (code: ${code}).`);
    return false;
  }
}

export const businessInbox = () => process.env.BUSINESS_EMAIL || business.email;
