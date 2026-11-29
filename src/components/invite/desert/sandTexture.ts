/** Small deterministic generator so the sand looks the same after every resize. */
function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Paints pale limestone sand once: low light from the upper left, wind ripples, loose grains. */
export function paintSandTexture(w: number, h: number, dpr: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const g = canvas.getContext("2d");
  if (!g) return canvas;
  const rand = seeded(7);
  const span = Math.hypot(w, h);
  g.scale(dpr, dpr);

  const base = g.createLinearGradient(0, 0, w * 0.45, h);
  base.addColorStop(0, "#f7eedd");
  base.addColorStop(0.55, "#eadabc");
  base.addColorStop(1, "#d5be98");
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);

  // Wind ripples: a soft shadow band with a lit crest riding on its upper edge, breaking off here and there
  g.save();
  g.translate(w / 2, h / 2);
  g.rotate(-0.17);
  g.lineCap = "round";
  for (let y = -span / 2, i = 0; y < span / 2; i++) {
    y += 11 + rand() * 7;
    const phase = i * 0.16 + rand() * 0.35;
    const amp = 9 + rand() * 6;
    const k = 0.0062 + rand() * 0.0012;
    const trace = (lift: number) => {
      g.beginPath();
      for (let x = -span / 2; x <= span / 2; x += 10) {
        const yy = y + lift + amp * Math.sin(x * k + phase) + 3 * Math.sin(x * 0.0173 + i * 0.7);
        if (x === -span / 2) g.moveTo(x, yy);
        else g.lineTo(x, yy);
      }
    };
    g.setLineDash([520 + rand() * 1100, 24 + rand() * 70]);
    g.lineDashOffset = rand() * 1200;
    const depth = 0.09 + rand() * 0.08;
    trace(1.5);
    g.strokeStyle = `rgba(132, 98, 52, ${depth})`;
    g.lineWidth = 5.5 + rand() * 3.5;
    g.stroke();
    trace(0);
    g.strokeStyle = `rgba(120, 88, 46, ${depth * 1.5})`;
    g.lineWidth = 1.1;
    g.stroke();
    trace(-2.2);
    g.strokeStyle = `rgba(255, 252, 243, ${0.42 + rand() * 0.3})`;
    g.lineWidth = 1.5;
    g.stroke();
  }
  g.restore();
  g.setLineDash([]);

  // Loose grains
  const specks = Math.round((w * h) / 100);
  for (let i = 0; i < specks; i++) {
    g.fillStyle = rand() > 0.5 ? "rgba(118, 90, 50, 0.17)" : "rgba(255, 255, 255, 0.4)";
    g.fillRect(rand() * w, rand() * h, 1.2, 1.2);
  }

  const light = g.createRadialGradient(w * 0.12, h * 0.05, 0, w * 0.12, h * 0.05, span * 0.85);
  light.addColorStop(0, "rgba(255, 251, 238, 0.55)");
  light.addColorStop(1, "rgba(255, 251, 238, 0)");
  g.fillStyle = light;
  g.fillRect(0, 0, w, h);

  const shade = g.createRadialGradient(w * 0.5, h * 0.48, span * 0.22, w * 0.5, h * 0.48, span * 0.72);
  shade.addColorStop(0, "rgba(120, 86, 42, 0)");
  shade.addColorStop(1, "rgba(120, 86, 42, 0.3)");
  g.fillStyle = shade;
  g.fillRect(0, 0, w, h);
  return canvas;
}
