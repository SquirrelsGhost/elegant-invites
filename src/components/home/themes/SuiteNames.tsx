interface SuiteNamesProps {
  hostsLine: string;
  /** Stack "A & B" on three lines like the signature invitations do. */
  stacked?: boolean;
  nameClassName?: string;
  ampColor?: string;
}

export default function SuiteNames({ hostsLine, stacked = false, nameClassName = "", ampColor }: SuiteNamesProps) {
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);

  if (!stacked || names.length !== 2) {
    return <span className={nameClassName}>{hostsLine}</span>;
  }

  return (
    <>
      <span className={`block ${nameClassName}`}>{names[0]}</span>
      <span className="block text-[0.42em] italic leading-[1.15] opacity-90" style={{ color: ampColor }}>
        &amp;
      </span>
      <span className={`block ${nameClassName}`}>{names[1]}</span>
    </>
  );
}
