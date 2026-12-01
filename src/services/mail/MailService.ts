import nodemailer from "nodemailer";
import {
  buildCustomRequestClientHtml,
  buildCustomRequestOperatorHtml,
  buildPostEventUpsellHtml,
  escapeMailHtml,
  wrapLuxuryMailShell,
} from "@/services/mail/UpsellMailTemplates";
import type { CustomRequestRecord } from "@/types/upsell.types";

export interface SendMailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(raw: string): string {
  return escapeMailHtml(raw);
}

function wrapLuxuryMail(title: string, bodyHtml: string): string {
  return wrapLuxuryMailShell(title, bodyHtml);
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

async function sendViaMtaKit(from: string, input: SendMailInput): Promise<boolean> {
  const mtakitKey = process.env.MAILFORGE_API_KEY?.trim();
  if (!mtakitKey) return false;

  const mtakitBase = (process.env.MAILFORGE_BASE_URL?.trim() || "https://mtakit.com").replace(/\/$/, "");
  try {
    const res = await fetch(`${mtakitBase}/api/v1/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${mtakitKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [input.to], subject: input.subject, html: input.html, text: input.text }),
      signal: AbortSignal.timeout(8_000),
    });
    if (res.ok) return true;
    const errText = await res.text().catch(() => "");
    console.error("[MailService] MTAKit HTTP error:", res.status, errText.slice(0, 240));
    return false;
  } catch (err) {
    console.error("[MailService] MTAKit delivery failed:", err);
    return false;
  }
}

export class MailService {
  static async send(input: SendMailInput): Promise<boolean> {
    const from = process.env.MAIL_FROM?.trim() || "Elegant Invites <contact@elegant-invites.com>";
    if (await sendViaMtaKit(from, input)) return true;
    if (await sendViaSmtp(from, input)) return true;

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

  static async sendVerificationEmail(params: { to: string; name: string; verifyUrl: string; code?: string }): Promise<boolean> {
    const cleanCode = params.code?.trim();
    const spacedCode = cleanCode ? `${cleanCode.slice(0, 3)} ${cleanCode.slice(3)}` : "";
    const codeHtml = cleanCode
      ? `<div style="margin:20px 0;padding:16px 20px;border:1px solid #c9a465;border-radius:12px;background:#fffdf9;text-align:center"><p style="margin:0 0 6px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9d7a43">Verification Code (15 min)</p><p style="margin:0;font-family:Georgia,serif;font-size:30px;font-weight:700;letter-spacing:0.28em;color:#1b1815">${escapeHtml(spacedCode)}</p></div>`
      : "";
    const codeText = cleanCode ? `\n\nYour 6-digit verification code (valid for 15 minutes): ${cleanCode}` : "";
    return MailService.send({
      to: params.to,
      subject: cleanCode ? `${cleanCode} — Verify your Elegant Invites host account` : "Verify your Elegant Invites host account",
      text: `Hello ${params.name},${codeText}\n\nOr verify your email address via link:\n${params.verifyUrl}\n\nThis link expires in 24 hours.`,
      html: wrapLuxuryMail(
        "Verify Your Email Address",
        `<p>Hello ${escapeHtml(params.name)},</p><p>Welcome to Elegant Invites. Enter this 6-digit code or click the button below to confirm your email address.</p>${codeHtml}<p style="margin-top:18px"><a href="${escapeHtml(params.verifyUrl)}" style="display:inline-block;padding:11px 22px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">Verify Email Address</a></p><p style="margin-top:16px;font-size:12px;color:#7a7166">This link expires in 24 hours.</p>`,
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

  static async sendCustomRequestNotification(req: CustomRequestRecord): Promise<boolean> {
    const to = process.env.SUPPORT_NOTIFY_EMAIL?.trim() || "contact@pycie.com";
    return MailService.send({
      to,
      subject: `[Atelier Request · ${req.packageId}] ${req.name} (${req.email})`,
      text: `New Atelier Request (${req.id}):\nPackage: ${req.packageId}\nName: ${req.name}\nEmail: ${req.email}\nPhone: ${req.phone}\nEvent: ${req.eventType} ${req.eventDate}\nBudget: ${req.budgetEur ?? "-"}\nDomain: ${req.desiredDomain || "-"}\n\n${req.details}`,
      html: buildCustomRequestOperatorHtml(req),
    });
  }

  static async sendCustomRequestConfirmation(req: CustomRequestRecord): Promise<boolean> {
    return MailService.send({
      to: req.email,
      subject: "Your Elegant Invites Atelier Request",
      text: `Dear ${req.name},\n\nThank you for contacting Elegant Invites Atelier (${req.packageId}). Our concierge team will reply within 12 hours.`,
      html: buildCustomRequestClientHtml(req),
    });
  }

  static async sendPostEventUpsellEmail(params: {
    to: string;
    hostsLine: string;
    slug: string;
    studioUrl: string;
  }): Promise<boolean> {
    return MailService.send({
      to: params.to,
      subject: `Turn ${params.hostsLine} photos & wishes into a Memory Book PDF`,
      text: `Congratulations! Preserve your ${params.hostsLine} (/i/${params.slug}) photo wall for 5 years and export a Memory Book PDF in Studio: ${params.studioUrl}\n\nOpt out of post-event reminders anytime: mailto:contact@pycie.com?subject=Unsubscribe%20Post-Event%20Reminders`,
      html: buildPostEventUpsellHtml(params.hostsLine, params.studioUrl),
    });
  }
}
