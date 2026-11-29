interface SkyCloudProps {
  className?: string;
}

/** One soft cumulus, used for the drifting sky and for the cloud bank the balloon climbs through. */
export default function SkyCloud({ className }: SkyCloudProps) {
  return (
    <svg className={className ? `kb-cloud ${className}` : "kb-cloud"} viewBox="0 0 200 80" aria-hidden="true">
      <path d="M22 62 C4 62 2 40 20 38 C18 20 44 12 54 26 C62 4 100 4 106 26 C120 14 146 22 142 40 C164 34 182 46 174 62 C188 66 184 78 170 76 H30 C16 78 12 66 22 62 Z" />
    </svg>
  );
}
