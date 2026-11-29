import MiniBalloon from "@/components/home/themes/MiniBalloon";

/** Cappadocia Dawn in miniature: pastel sunrise, fairy chimneys and a small fleet of balloons drifting up. */
export default function BalloonFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-balloon">
      <span className="hx-face-dawn-sun" />
      <svg viewBox="0 0 200 50" preserveAspectRatio="none" className="hx-face-chimneys">
        <path d="M0 50V30C30 22 70 26 100 30C134 34 170 24 200 28V50Z" fill="#D7A3C4" />
        <path d="M12 50L18 18H26L32 50ZM42 50L47 26H54L59 50ZM148 50L154 20H162L168 50ZM176 50L181 28H188L193 50Z" fill="#E9B79C" />
        <path d="M15 20L22 6L29 20ZM44.5 28L50.5 15L56.5 28ZM151 22L158 8L165 22ZM178.5 30L184.5 17L190.5 30Z" fill="#B67F78" />
        <path d="M0 50V43C40 37 90 42 130 41C160 40 180 42 200 39V50Z" fill="#F3CFA6" />
      </svg>
      <MiniBalloon className="hx-face-fleet hx-face-fleet-a" base="#D9634A" stripe="#FBEFDD" />
      <MiniBalloon className="hx-face-fleet hx-face-fleet-b" base="#3F8F86" stripe="#FBEFDD" />
      <MiniBalloon className="hx-face-fleet hx-face-fleet-c" base="#6D80C4" stripe="#FBEFDD" band="#F0A64A" />
    </span>
  );
}
