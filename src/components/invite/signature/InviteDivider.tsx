interface InviteDividerProps {
  className?: string;
}

export default function InviteDivider({ className = "" }: InviteDividerProps) {
  return (
    <div aria-hidden="true" className={`inv-divider ${className}`}>
      <span />
    </div>
  );
}
