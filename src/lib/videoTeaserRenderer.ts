import type { InvitationPalette } from "@/types/invite.types";

export interface VideoTeaserInput {
  hostsLine: string;
  headline: string;
  monogram: string;
  dateLabel: string;
  venueName: string;
  venueCity: string;
  slug: string;
  palette: InvitationPalette;
}

function drawFrame(ctx: CanvasRenderingContext2D, input: VideoTeaserInput, t: number): void {
  const W = 1080;
  const H = 1920;
  const { surface, ink, accent, border } = input.palette;

  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, W, H);

  const grad = ctx.createRadialGradient(W / 2, H * 0.35, 40, W / 2, H * 0.35, 680);
  grad.addColorStop(0, `${accent}33`);
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = `${accent}88`;
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, W - 112, H - 112);
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, W - 152, H - 152);

  const sealAlpha = Math.min(1, t * 3);
  const sealScale = 0.85 + Math.min(0.15, t * 0.3);
  ctx.save();
  ctx.globalAlpha = sealAlpha;
  ctx.translate(W / 2, 500);
  ctx.scale(sealScale, sealScale);
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 40px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(input.monogram || "E & I", 0, 2);
  ctx.restore();

  const textAlpha = Math.max(0, Math.min(1, (t - 0.15) * 2.5));
  ctx.save();
  ctx.globalAlpha = textAlpha;
  ctx.textAlign = "center";
  ctx.fillStyle = accent;
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.fillText("YOU ARE CORDIALLY INVITED", W / 2, 680);

  ctx.fillStyle = ink;
  ctx.font = "600 84px Georgia, serif";
  wrapText(ctx, input.hostsLine, W / 2, 820, 820, 96);

  ctx.globalAlpha = Math.max(0, Math.min(1, (t - 0.35) * 2.5));
  ctx.font = "400 34px Georgia, serif";
  wrapText(ctx, input.headline || "Celebrate With Us", W / 2, 1080, 780, 48);

  ctx.fillStyle = accent;
  ctx.fillRect(W / 2 - 90, 1220, 180, 2);

  ctx.fillStyle = ink;
  ctx.font = "600 42px Georgia, serif";
  ctx.fillText(input.dateLabel, W / 2, 1320);

  ctx.font = "500 32px system-ui, sans-serif";
  ctx.fillText([input.venueName, input.venueCity].filter(Boolean).join(" · "), W / 2, 1390);

  ctx.globalAlpha = Math.max(0, Math.min(1, (t - 0.55) * 2.5));
  ctx.fillStyle = accent;
  ctx.font = "600 28px system-ui, sans-serif";
  ctx.fillText(`elegant-invites.com/i/${input.slug}`, W / 2, 1660);
  ctx.restore();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number): void {
  const words = text.split(/\s+/);
  let line = "";
  let currY = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = w;
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currY);
}

export async function renderWhatsAppVideoTeaser(input: VideoTeaserInput): Promise<{ blobUrl: string; ext: string }> {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx || typeof MediaRecorder === "undefined") {
    throw new Error("Video rendering is not supported in this browser.");
  }

  const mimeType = MediaRecorder.isTypeSupported("video/mp4;codecs=avc1")
    ? "video/mp4;codecs=avc1"
    : MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
  const ext = mimeType.includes("mp4") ? "mp4" : "webm";

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 3_500_000 });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data.size > 0) chunks.push(ev.data);
  };

  const durationMs = 7000;
  const start = performance.now();
  const finished = new Promise<Blob>((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
  });

  recorder.start();
  await new Promise<void>((resolve) => {
    function step() {
      const elapsed = performance.now() - start;
      const t = Math.min(1, elapsed / durationMs);
      if (ctx) drawFrame(ctx, input, t);
      if (elapsed < durationMs) {
        requestAnimationFrame(step);
      } else {
        recorder.stop();
        resolve();
      }
    }
    requestAnimationFrame(step);
  });

  const blob = await finished;
  return { blobUrl: URL.createObjectURL(blob), ext };
}
