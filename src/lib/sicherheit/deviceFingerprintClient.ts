export interface ClientDeviceTelemetry {
  fingerprint: string;
  timezone: string;
}

function readWebGlRenderer(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return "no-webgl";
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (!dbg) return "webgl-masked";
    const vendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) ?? "");
    const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "");
    return `${vendor}|${renderer}`;
  } catch {
    return "webgl-err";
  }
}

async function sha256Hex32(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  const bytes = new Uint8Array(digest);
  let hex = "";
  for (let i = 0; i < 16; i++) {
    hex += (bytes[i] ?? 0).toString(16).padStart(2, "0");
  }
  return hex;
}

export async function collectDeviceTelemetry(): Promise<ClientDeviceTelemetry> {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const screenSpec =
    typeof window !== "undefined"
      ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth}@${Math.round(window.devicePixelRatio || 1)}`
      : "0x0";
  const cores = typeof navigator !== "undefined" ? String(navigator.hardwareConcurrency || 0) : "0";
  const platform = typeof navigator !== "undefined" ? navigator.platform || "" : "";
  const lang = typeof navigator !== "undefined" ? navigator.language || "" : "";
  const gpu = typeof document !== "undefined" ? readWebGlRenderer() : "ssr";

  const raw = `pycie-hw-v1|${gpu}|${screenSpec}|${cores}|${timezone}|${platform}|${lang}`;
  const hash = await sha256Hex32(raw);
  return {
    fingerprint: `HW-${hash}`,
    timezone,
  };
}
