import type { ReactNode } from "react";

interface InviteStageBackdropProps {
  envelopeBg: string;
  accentColor: string;
  children: ReactNode;
}

export default function InviteStageBackdrop({
  envelopeBg,
  accentColor,
  children,
}: InviteStageBackdropProps) {
  return (
    <main
      className="relative min-h-[100dvh] overflow-hidden px-4 py-10 sm:py-16"
      style={{
        backgroundColor: envelopeBg,
        backgroundImage: `radial-gradient(circle at 50% 18%, ${accentColor}26 0%, transparent 58%), radial-gradient(circle at 50% 90%, rgba(0,0,0,0.45) 0%, transparent 65%)`,
      }}
    >
      <div className="relative z-10">{children}</div>
    </main>
  );
}
