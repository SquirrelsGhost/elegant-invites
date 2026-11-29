// Needs client timer to tick live countdown every second
"use client";

import { useEffect, useState } from "react";
import CountdownCell from "@/components/invite/signature/CountdownCell";

interface SignatureCountdownProps {
  eventDateIso: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    eventDay: string;
  };
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeRemaining(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const diff = Math.max(0, targetMs - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, arrived: false };
}

export default function SignatureCountdown({ eventDateIso, labels }: SignatureCountdownProps) {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const sync = () => setParts(computeRemaining(eventDateIso));
    const timer = window.setInterval(sync, 1000);
    const immediate = window.setTimeout(sync, 0);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(immediate);
    };
  }, [eventDateIso]);

  if (!parts) return <div className="inv-count h-[4.6rem]" aria-hidden="true" />;

  if (parts.arrived) {
    return (
      <p className="inv-foil font-editorial text-center text-2xl font-semibold tracking-[0.12em] uppercase">
        {labels.eventDay}
      </p>
    );
  }

  const cells = [
    { val: parts.days, label: labels.days },
    { val: parts.hours, label: labels.hours },
    { val: parts.minutes, label: labels.minutes },
    { val: parts.seconds, label: labels.seconds },
  ];

  return (
    <div className="inv-count" role="timer">
      {cells.map((cell) => (
        <CountdownCell key={cell.label} value={cell.val} label={cell.label} />
      ))}
    </div>
  );
}
