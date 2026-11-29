interface FermanRollerProps {
  side: "top" | "bottom";
}

/** One rolled end of the decree: a parchment cylinder on a wooden rod with turned gold finials. */
export default function FermanRoller({ side }: FermanRollerProps) {
  return (
    <div className={`sf-roller sf-roller-${side}`} aria-hidden="true">
      <span className="sf-finial sf-finial-left" />
      <span className="sf-roll-body" />
      <span className="sf-finial sf-finial-right" />
    </div>
  );
}
