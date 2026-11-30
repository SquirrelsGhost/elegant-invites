import Image from "next/image";

/** Lacquered salon door with brass escutcheon and alpha keyhole cutout (static GPU-friendly WebP). */
export default function KeyholeDoor() {
  return (
    <Image
      src="/images/soiree/keyhole-door.webp"
      alt=""
      fill
      priority
      unoptimized
      sizes="100vw"
      className="sn-door"
      aria-hidden="true"
    />
  );
}
