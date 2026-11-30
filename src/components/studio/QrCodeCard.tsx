// Needs browser QR generation and canvas/dataURL download for printable table cards
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Download } from "lucide-react";

interface QrCodeCardProps {
  url: string;
  slug: string;
  title?: string;
  downloadSuffix?: string;
}

export default function QrCodeCard({ url, slug, title = "Print & Table QR", downloadSuffix = "qr" }: QrCodeCardProps) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, { width: 420, margin: 2, color: { dark: "#161412", light: "#FAF8F4" } })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{title}</p>
      {dataUrl ? (
        <Image
          src={dataUrl}
          alt={`QR code for ${url}`}
          width={160}
          height={160}
          unoptimized
          className="mt-3 h-40 w-40 rounded-xl border border-[var(--border)]"
        />
      ) : (
        <div className="mt-3 h-40 w-40 animate-pulse rounded-xl bg-[var(--surface-muted)]" />
      )}
      <p className="mt-2 max-w-[220px] truncate text-[11px] text-[var(--ink-muted)]">{url}</p>
      {dataUrl && (
        <a
          href={dataUrl}
          download={`${slug}-${downloadSuffix}.png`}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
        >
          <Download className="h-3.5 w-3.5" /> Download PNG
        </a>
      )}
    </div>
  );
}
