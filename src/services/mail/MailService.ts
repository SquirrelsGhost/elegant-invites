import nodemailer from "nodemailer";

export interface SendMailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function wrapLuxuryMail(title: string, bodyHtml: string): string {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px;background:#faf7f2;color:#1b1815;border:1px solid #e7dfd3;border-radius:16px">
  <p style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#9d7a43;margin:0 0 12px">ELEGANT INVITES · ATELIER</p>
  <h1 style="font-size:24px;font-weight:600;margin:0 0 16px">${escapeHtml(title)}</h1>
  <div style="font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.6;color:#3d3730">${bodyHtml}</div>
  <hr style="border:none;border-top:1px solid #e7dfd3;margin:24px 0" />
  <p style="font-family:system-ui,-apple-system,sans-serif;font-size:11px;color:#7a7166;margin:0">Elegant Invites · Pycie · https://elegant-invites.com</p>
</div>`;
}

async function sendViaSmtp(from: string, input: SendMailInput): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return false;

  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const secure = process.env.SMTP_SECURE?.trim() === "true" || port === 465;
  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 10_000,
    });
    await transporter.sendMail({ from, to: input.to, subject: input.subject, html: input.html, text: input.text });
    return true;
  } catch (err) {
    console.error("[MailService] SMTP delivery failed:", (err as Error)?.message ?? err);
    return false;
  }
}

export class MailService {
  static async send(input: SendMailInput): Promise<boolean> {
    const from = process.env.MAIL_FROM?.trim() || "Elegant Invites <contact@elegant-invites.com>";
    if (await sendViaSmtp(from, input)) return true;

    const mtakitKey = process.env.MAILFORGE_API_KEY?.trim();
    const mtakitBase = (process.env.MAILFORGE_BASE_URL?.trim() || "https://mtakit.com").replace(/\/$/, "");
    if (mtakitKey) {
      try {
        const res = await fetch(`${mtakitBase}/api/v1/send`, {
          method: "POST",
          headers: { Authorization: `Bearer ${mtakitKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: input.to, subject: input.subject, html: input.html, text: input.text }),
          signal: AbortSignal.timeout(8_000),
        });
        if (res.ok) return true;
      } catch (err) {
        console.error("[MailService] MTAKit delivery failed:", err);
      }
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: [input.to], subject: input.subject, html: input.html, text: input.text }),
          signal: AbortSignal.timeout(8_000),
        });
        if (!res.ok) console.error("[MailService] Resend HTTP error:", res.status);
        return res.ok;
      } catch (err) {
        console.error("[MailService] Resend delivery failed:", err);
      }
    }
    return false;
  }

  static async sendOrderReceipt(params: {
    to: string;
    tierName: string;
    amountEur: number;
    invoiceUrl?: string | null;
  }): Promise<void> {
    const invoiceLine = params.invoiceUrl
      ? `<p style="margin-top:16px"><a href="${escapeHtml(params.invoiceUrl)}" style="display:inline-block;padding:10px 20px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">View Stripe Invoice / Receipt</a></p>`
      : "";
    await MailService.send({
      to: params.to,
      subject: `Your Elegant Invites ${params.tierName} Pass (€${params.amountEur})`,
      text: `Thank you for choosing Elegant Invites. Your ${params.tierName} Pass (€${params.amountEur}) is unlocked inside your Studio.${params.invoiceUrl ? ` Invoice: ${params.invoiceUrl}` : ""}`,
      html: wrapLuxuryMail(
        `${params.tierName} Pass Confirmed`,
        `<p>Thank you for choosing <strong>Elegant Invites</strong>.</p><p>Your <strong>${escapeHtml(params.tierName)} Pass (€${params.amountEur})</strong> is now active inside your Studio.</p>${invoiceLine}`,
      ),
    });
  }

  static async sendVerificationEmail(params: { to: string; name: string; verifyUrl: string }): Promise<boolean> {
    return MailService.send({
      to: params.to,
      subject: "Verify your Elegant Invites host account",
      text: `Hello ${params.name},\n\nPlease verify your email address for Elegant Invites:\n${params.verifyUrl}\n\nThis link expires in 24 hours.`,
      html: wrapLuxuryMail(
        "Verify Your Email Address",
        `<p>Hello ${escapeHtml(params.name)},</p><p>Welcome to Elegant Invites. Please confirm your email address to secure your host workspace.</p><p style="margin-top:18px"><a href="${escapeHtml(params.verifyUrl)}" style="display:inline-block;padding:11px 22px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">Verify Email Address</a></p><p style="margin-top:16px;font-size:12px;color:#7a7166">This link expires in 24 hours.</p>`,
      ),
    });
  }

  static async sendPasswordResetEmail(params: { to: string; name: string; resetUrl: string }): Promise<boolean> {
    return MailService.send({
      to: params.to,
      subject: "Reset your Elegant Invites password",
      text: `Hello ${params.name},\n\nUse this one-time link to reset your password (valid for 30 minutes):\n${params.resetUrl}\n\nIf you did not request this, you can safely ignore this email.`,
      html: wrapLuxuryMail(
        "Password Reset Request",
        `<p>Hello ${escapeHtml(params.name)},</p><p>Use the button below to choose a new password for your Elegant Invites account.</p><p style="margin-top:18px"><a href="${escapeHtml(params.resetUrl)}" style="display:inline-block;padding:11px 22px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">Reset Password</a></p><p style="margin-top:16px;font-size:12px;color:#7a7166">This one-time link expires in 30 minutes. If you did not request it, ignore this message.</p>`,
      ),
    });
  }

  static async sendConciergeRequestNotification(params: {
    invitationId: string;
    slug: string;
    hostsLine: string;
    ownerName: string;
    ownerEmail: string;
    eventDate: string;
    venueCity: string;
  }): Promise<boolean> {
    const to = process.env.SUPPORT_NOTIFY_EMAIL?.trim() || "contact@pycie.com";
    const liveUrl = `https://elegant-invites.com/i/${params.slug}`;
    return MailService.send({
      to,
      subject: `[Royal Concierge] ${params.hostsLine} (/i/${params.slug})`,
      text: `New Royal Concierge request:\nHosts: ${params.hostsLine}\nOwner: ${params.ownerName} (${params.ownerEmail})\nDate: ${params.eventDate}\nCity: ${params.venueCity}\nInvitation ID: ${params.invitationId}\nLive URL: ${liveUrl}`,
      html: wrapLuxuryMail(
        "Royal Concierge Setup Requested",
        `<p>A host requested <strong>Done-for-You Royal Concierge</strong> setup.</p>
        <p><strong>Hosts:</strong> ${escapeHtml(params.hostsLine)}<br/>
        <strong>Account:</strong> ${escapeHtml(params.ownerName)} (${escapeHtml(params.ownerEmail)})<br/>
        <strong>Event:</strong> ${escapeHtml(params.eventDate)} · ${escapeHtml(params.venueCity)}<br/>
        <strong>Invitation ID:</strong> ${escapeHtml(params.invitationId)}</p>
        <p style="margin-top:18px"><a href="${escapeHtml(liveUrl)}" style="display:inline-block;padding:11px 22px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">Open Live Invitation</a></p>`,
      ),
    });
  }
}
