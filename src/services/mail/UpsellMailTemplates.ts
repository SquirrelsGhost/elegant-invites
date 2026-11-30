import type { CustomRequestRecord } from "@/types/upsell.types";

export function escapeMailHtml(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function wrapLuxuryMailShell(title: string, bodyHtml: string): string {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px;background:#faf7f2;color:#1b1815;border:1px solid #e7dfd3;border-radius:16px">
  <p style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#9d7a43;margin:0 0 12px">ELEGANT INVITES · ATELIER</p>
  <h1 style="font-size:24px;font-weight:600;margin:0 0 16px">${escapeMailHtml(title)}</h1>
  <div style="font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.6;color:#3d3730">${bodyHtml}</div>
  <hr style="border:none;border-top:1px solid #e7dfd3;margin:24px 0" />
  <p style="font-family:system-ui,-apple-system,sans-serif;font-size:11px;color:#7a7166;margin:0">
    Elegant Invites · PYCIE Studio · Rötestraße 20, 74321 Bietigheim-Bissingen ·
    <a href="https://elegant-invites.com/legal" style="color:#7a7166">Legal</a> ·
    <a href="https://elegant-invites.com/privacy" style="color:#7a7166">Privacy</a>
  </p>
</div>`;
}

export function buildCustomRequestOperatorHtml(req: CustomRequestRecord): string {
  return wrapLuxuryMailShell(
    "New Bespoke / Atelier Request",
    `<p><strong>Package:</strong> ${escapeMailHtml(req.packageId)}<br/>
    <strong>Client:</strong> ${escapeMailHtml(req.name)} (${escapeMailHtml(req.email)})<br/>
    <strong>WhatsApp/Phone:</strong> ${escapeMailHtml(req.phone || "—")}<br/>
    <strong>Event:</strong> ${escapeMailHtml(req.eventType || "—")} · ${escapeMailHtml(req.eventDate || "—")}<br/>
    <strong>Guests:</strong> ${req.guestCount ?? "—"} · <strong>Budget:</strong> ${req.budgetEur ? `€${req.budgetEur}` : "—"}<br/>
    <strong>Domain:</strong> ${escapeMailHtml(req.desiredDomain || "—")}</p>
    <p style="margin-top:12px;padding:12px;background:#f3ede2;border-radius:10px">${escapeMailHtml(req.details || "No extra notes.")}</p>`,
  );
}

export function buildCustomRequestClientHtml(req: CustomRequestRecord): string {
  return wrapLuxuryMailShell(
    "Your Atelier Request is Confirmed",
    `<p>Dear ${escapeMailHtml(req.name)},</p>
    <p>Thank you for reaching out to <strong>Elegant Invites Atelier</strong> regarding <strong>${escapeMailHtml(req.packageId)}</strong>.</p>
    <p>Our concierge team is reviewing your celebration details and will reply personally within 12 hours.</p>`,
  );
}

export function buildPostEventUpsellHtml(hostsLine: string, studioUrl: string): string {
  return wrapLuxuryMailShell(
    `Preserve ${hostsLine} Forever`,
    `<p>Congratulations on your celebration! Your guests shared beautiful wishes and candid moments on <strong>${escapeMailHtml(hostsLine)}</strong>.</p>
    <p>Keep your Guest Photo Wall & RSVP Guestbook online for <strong>5 full years</strong> and export a print-ready <strong>Editorial Memory Book PDF</strong> inside your Studio for just €29.</p>
    <p style="margin-top:18px"><a href="${escapeMailHtml(studioUrl)}" style="display:inline-block;padding:11px 22px;background:#1b1815;color:#faf7f2;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600">Create Memory Book & 5-Year Archive</a></p>
    <p style="margin-top:18px;font-size:11px;color:#7a7166">Do not wish to receive post-event archive reminders? <a href="mailto:contact@pycie.com?subject=Unsubscribe%20Post-Event%20Reminders" style="color:#7a7166">Opt out via email</a> (§ 7(3) UWG).</p>`,
  );
}
