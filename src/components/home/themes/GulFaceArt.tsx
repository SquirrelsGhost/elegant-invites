import RoseBloom from "@/components/home/themes/RoseBloom";

const PETALS = [
  { left: "22%", delay: 0, duration: 9 },
  { left: "41%", delay: 3.4, duration: 11 },
  { left: "63%", delay: 1.6, duration: 8.5 },
  { left: "79%", delay: 5.2, duration: 10 },
] as const;

/** Gül Bahçesi in miniature: a blush garden with open roses in the corners and petals drifting down. */
export default function GulFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-gul">
      {PETALS.map((petal) => (
        <i
          key={petal.left}
          className="hx-face-petal"
          style={{ left: petal.left, animationDelay: `${petal.delay}s`, animationDuration: `${petal.duration}s` }}
        />
      ))}
      <RoseBloom className="hx-face-rose hx-face-rose-a" />
      <RoseBloom className="hx-face-rose hx-face-rose-b" />
      <RoseBloom className="hx-face-rose hx-face-rose-c" />
    </span>
  );
}
