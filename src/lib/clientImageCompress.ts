export interface CompressedPhotoResult {
  blob: Blob;
  width: number;
  height: number;
  fileName: string;
}

const MAX_DIM = 1600;
const MAX_RAW_KEEP_BYTES = 1_400_000;

export async function compressImageForUpload(file: File): Promise<CompressedPhotoResult> {
  if (typeof window === "undefined") {
    return { blob: file, width: 0, height: 0, fileName: file.name };
  }

  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    return { blob: file, width: 0, height: 0, fileName: file.name };
  }

  const origW = bitmap.width;
  const origH = bitmap.height;
  const scale = Math.min(1, MAX_DIM / Math.max(origW, origH, 1));
  const targetW = Math.max(1, Math.round(origW * scale));
  const targetH = Math.max(1, Math.round(origH * scale));

  if (scale === 1 && file.size <= MAX_RAW_KEEP_BYTES && (file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp")) {
    bitmap.close();
    return { blob: file, width: origW, height: origH, fileName: file.name };
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return { blob: file, width: origW, height: origH, fileName: file.name };
  }

  ctx.drawImage(bitmap, 0, 0, targetW, targetH);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
  if (!blob) {
    return { blob: file, width: origW, height: origH, fileName: file.name };
  }
  return { blob, width: targetW, height: targetH, fileName: "guest-photo.jpg" };
}
