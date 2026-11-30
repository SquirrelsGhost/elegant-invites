import type { GuestPhotoMeta, InvitationPalette, RsvpSubmission } from "@/types/invite.types";

export interface MemoryBookInput {
  hostsLine: string;
  headline: string;
  dateLabel: string;
  venueName: string;
  venueCity: string;
  palette: InvitationPalette;
  rsvps: readonly RsvpSubmission[];
  photos: readonly GuestPhotoMeta[];
}

function esc(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function openMemoryBookPrintWindow(input: MemoryBookInput): void {
  const wishesHtml = input.rsvps
    .filter((r) => r.message || r.attending)
    .map(
      (r) =>
        `<div style="padding:14px 18px;border:1px solid ${esc(input.palette.border)};border-radius:14px;margin-bottom:12px">
          <div style="font-weight:700;font-size:14px">${esc(r.guestName)} ${r.attending ? `· ${r.partySize} Guests` : ""}</div>
          ${r.message ? `<p style="margin:6px 0 0;font-style:italic;font-size:13px">“${esc(r.message)}”</p>` : ""}
        </div>`,
    )
    .join("");

  const photosHtml = input.photos
    .map(
      (p) =>
        `<figure style="margin:0;break-inside:avoid;border:1px solid ${esc(input.palette.border)};border-radius:14px;overflow:hidden;background:#fff">
          <img src="${esc(p.imageUrl)}" alt="${esc(p.guestName)}" style="width:100%;height:260px;object-fit:cover;display:block"/>
          <figcaption style="padding:10px 12px;font-size:12px"><strong>${esc(p.guestName)}</strong>${p.caption ? ` — ${esc(p.caption)}` : ""}</figcaption>
        </figure>`,
    )
    .join("");

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(input.hostsLine)} — Memory Book</title>
  <style>
    body{font-family:Georgia,serif;margin:0;padding:28px;background:#faf7f2;color:${esc(input.palette.ink)}}
    .cover{max-width:780px;margin:0 auto 36px;padding:72px 48px;background:${esc(input.palette.surface)};border:2px solid ${esc(input.palette.accent)};border-radius:24px;text-align:center;page-break-after:always}
    .sec{max-width:820px;margin:0 auto 36px}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
    @media print{body{background:#fff;padding:0}.no-print{display:none}}
  </style></head><body>
  <div class="no-print" style="text-align:center;margin-bottom:20px"><button onclick="window.print()" style="padding:10px 22px;border-radius:999px;border:none;background:#161412;color:#fff;cursor:pointer;font-weight:600">Save Memory Book as PDF</button></div>
  <section class="cover">
    <p style="font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:${esc(input.palette.accent)}">KEEPSAKE MEMORY BOOK</p>
    <h1 style="font-size:46px;margin:16px 0">${esc(input.hostsLine)}</h1>
    <p style="font-size:16px;opacity:.85">${esc(input.headline)}</p>
    <p style="margin-top:28px;font-weight:700">${esc(input.dateLabel)}</p>
    <p style="font-size:14px;opacity:.75">${esc(input.venueName)} · ${esc(input.venueCity)}</p>
  </section>
  ${wishesHtml ? `<section class="sec"><h2>Guest Wishes (${input.rsvps.length})</h2>${wishesHtml}</section>` : ""}
  ${photosHtml ? `<section class="sec"><h2>Photo Wall Gallery (${input.photos.length})</h2><div class="grid">${photosHtml}</div></section>` : ""}
  </body></html>`;

  const win = window.open("", "_blank", "noopener,noreferrer");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
