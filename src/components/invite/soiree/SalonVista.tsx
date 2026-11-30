import Image from "next/image";

/** The salon behind the door: pre-rendered candlelit WebP vista with a lightweight static vignette. */
export default function SalonVista() {
  return (
    <div className="sn-vista-frame" aria-hidden="true">
      <Image
        src="/images/soiree/salon-vista.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={85}
        className="sn-vista"
      />
      <span className="sn-vista-vignette" />
    </div>
  );
}
