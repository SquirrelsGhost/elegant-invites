import QRCode from "qrcode";
import type { InvitationPalette, InvitationScheduleItem } from "@/types/invite.types";

export interface PrintSuiteInput {
  hostsLine: string;
  monogram: string;
  dateLabel: string;
  venueName: string;
  venueCity: string;
  slug: string;
  palette: InvitationPalette;
  schedule: readonly InvitationScheduleItem[];
  inviteUrl: string;
  photoWallUrl: string;
}

function esc(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function openPrintSuiteWindow(input: PrintSuiteInput): Promise<void> {
  const [inviteQr, photoQr] = await Promise.all([
    QRCode.toDataURL(input.inviteUrl, { width: 420, margin: 1, color: { dark: input.palette.ink, light: input.palette.surface } }),
    QRCode.toDataURL(input.photoWallUrl, { width: 420, margin: 1, color: { dark: input.palette.ink, light: input.palette.surface } }),
  ]);

  const scheduleHtml = input.schedule
    .map(
      (s) =>
        `<div style="margin:10px 0;padding:8px 0;border-bottom:1px solid ${esc(input.palette.border)}"><strong>${esc(s.time)}</strong> — ${esc(s.title)}${s.subtitle ? `<div style="font-size:12px;opacity:.75">${esc(s.subtitle)}</div>` : ""}</div>`,
    )
    .join("");

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(input.hostsLine)} — Print Suite</title>
  <style>
    body{font-family:Georgia,serif;margin:0;padding:24px;background:#f5f2ec;color:${esc(input.palette.ink)}}
    .sheet{max-width:780px;margin:0 auto 32px;background:${esc(input.palette.surface)};border:2px solid ${esc(input.palette.accent)};border-radius:20px;padding:42px;text-align:center;page-break-after:always}
    .eyebrow{font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:${esc(input.palette.accent)};font-weight:700}
    h1{font-size:38px;margin:12px 0}
    img{width:220px;height:220px;border-radius:14px;border:1px solid ${esc(input.palette.border)};margin:18px auto;display:block}
    @media print{body{background:#fff;padding:0}.no-print{display:none}}
  </style></head><body>
  <div class="no-print" style="text-align:center;margin-bottom:20px"><button onclick="window.print()" style="padding:10px 22px;border-radius:999px;border:none;background:#161412;color:#fff;cursor:pointer;font-weight:600">Print / Save as PDF</button></div>
  <div class="sheet"><div class="eyebrow">${esc(input.monogram)} · GUEST PHOTO WALL</div><h1>Share Your Moments</h1><p>${esc(input.hostsLine)} · ${esc(input.dateLabel)}</p><img src="${photoQr}" alt="Photo Wall QR"/><p style="font-size:13px;opacity:.75">Scan with your camera to upload candid photos — no app required.</p></div>
  <div class="sheet"><div class="eyebrow">${esc(input.monogram)} · DIGITAL INVITATION</div><h1>${esc(input.hostsLine)}</h1><p>${esc(input.venueName)} · ${esc(input.venueCity)}</p><img src="${inviteQr}" alt="Invite QR"/><p style="font-size:13px;opacity:.75">Schedule, Google Maps, Seating & RSVP</p></div>
  <div class="sheet"><div class="eyebrow">${esc(input.monogram)} · PROGRAM & MENU</div><h1>${esc(input.hostsLine)}</h1><p>${esc(input.dateLabel)}</p><div style="text-align:left;max-width:460px;margin:24px auto">${scheduleHtml || "<p>Welcome & Celebration</p>"}</div></div>
  </body></html>`;

  const win = window.open("", "_blank", "noopener,noreferrer");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
