interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface Mote {
  x: number;
  y: number;
  v: number;
  wobble: number;
}

interface Meteor {
  x: number;
  y: number;
  age: number;
}

export interface DesertAir {
  resize: (w: number, h: number) => void;
  /** `night` runs from 0 (sunset) to 1 (deep night). */
  draw: (ctx: CanvasRenderingContext2D, time: number, dt: number, night: number) => void;
}

/** The air over the dunes: stars that come out as the sky darkens, sand blowing off the crests, a rare shooting star. */
export function createDesertAir(): DesertAir {
  let w = 0;
  let h = 0;
  let stars: Star[] = [];
  let motes: Mote[] = [];
  let meteor: Meteor | null = null;
  let nextMeteor = 5;

  return {
    resize(width, height) {
      w = width;
      h = height;
      stars = Array.from({ length: Math.round((w * h) / 6200) + 20 }, () => ({
        x: Math.random() * w,
        y: Math.random() ** 1.5 * h * 0.74,
        r: 0.4 + Math.random() ** 3 * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.8,
      }));
      motes = Array.from({ length: Math.round(w / 16) + 14 }, () => ({
        x: Math.random() * w,
        y: h * (0.76 + Math.random() * 0.24),
        v: 26 + Math.random() * 70,
        wobble: Math.random() * Math.PI * 2,
      }));
    },
    draw(ctx, time, dt, night) {
      ctx.clearRect(0, 0, w, h);
      const sky = 0.14 + 0.86 * night;
      for (const s of stars) {
        const alpha = sky * (0.4 + 0.6 * Math.sin(time * s.speed + s.phase) ** 2) * (1 - (s.y / (h * 0.74)) * 0.7);
        if (alpha < 0.03) continue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 247, 232, ${alpha})`;
        ctx.fill();
        if (s.r > 1.3 && alpha > 0.5) {
          ctx.fillStyle = `rgba(255, 247, 232, ${alpha * 0.16})`;
          ctx.fillRect(s.x - 6, s.y - 0.4, 12, 0.8);
          ctx.fillRect(s.x - 0.4, s.y - 6, 0.8, 12);
        }
      }

      // Sand lifting off the dune crests: warm in the last light, silver under the moon
      const tone = `${Math.round(255 - night * 40)}, ${Math.round(216 + night * 8)}, ${Math.round(164 + night * 76)}`;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(${tone}, ${0.34 - night * 0.14})`;
      ctx.beginPath();
      for (const m of motes) {
        m.x += m.v * dt;
        m.y += Math.sin(time * 0.9 + m.wobble) * 6 * dt - 2 * dt;
        if (m.x > w + 20 || m.y < h * 0.72) {
          m.x = -20;
          m.y = h * (0.76 + Math.random() * 0.24);
        }
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.v * 0.1, m.y + 0.4);
      }
      ctx.stroke();

      if (night > 0.6) {
        nextMeteor -= dt;
        if (nextMeteor <= 0 && !meteor) {
          meteor = { x: w * (0.15 + Math.random() * 0.6), y: h * (0.06 + Math.random() * 0.22), age: 0 };
          nextMeteor = 7 + Math.random() * 6;
        }
      }
      if (meteor) {
        meteor.age += dt;
        const t = meteor.age / 0.9;
        if (t >= 1) meteor = null;
        else {
          const x = meteor.x + t * w * 0.24;
          const y = meteor.y + t * h * 0.09;
          const tail = ctx.createLinearGradient(x, y, x - 90, y - 34);
          tail.addColorStop(0, `rgba(255, 250, 236, ${Math.sin(Math.PI * t) * 0.9})`);
          tail.addColorStop(1, "rgba(255, 250, 236, 0)");
          ctx.strokeStyle = tail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - 90, y - 34);
          ctx.stroke();
        }
      }
    },
  };
}
