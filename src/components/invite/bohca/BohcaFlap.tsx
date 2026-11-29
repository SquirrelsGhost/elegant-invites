import EmbroideryMotif from "@/components/invite/bohca/EmbroideryMotif";

export type BohcaSide = "top" | "right" | "bottom" | "left";

interface BohcaFlapProps {
  side: BohcaSide;
}

/** Gold piping along the two folded edges and a row of stitches just inside it (viewBox 0..100, stretched to the screen). */
const TRIM: Record<BohcaSide, { piping: string; stitch: string }> = {
  top: { piping: "0,0 50,50 100,0", stitch: "4.5,0 50,45.5 95.5,0" },
  right: { piping: "100,0 50,50 100,100", stitch: "100,4.5 54.5,50 100,95.5" },
  bottom: { piping: "0,100 50,50 100,100", stitch: "4.5,100 50,54.5 95.5,100" },
  left: { piping: "0,0 50,50 0,100", stitch: "0,4.5 45.5,50 0,95.5" },
};

/** One triangular corner of the folded velvet cloth, embroidered in gold. */
export default function BohcaFlap({ side }: BohcaFlapProps) {
  return (
    <div className={`zb-flap zb-flap-${side}`}>
      <div className="zb-flap-cloth">
        <svg className="zb-flap-trim" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline className="zb-fold" points={TRIM[side].piping} />
          <polyline className="zb-piping" points={TRIM[side].piping} />
          <polyline className="zb-stitch" points={TRIM[side].stitch} />
        </svg>
        <span className="zb-flap-motif">
          <EmbroideryMotif />
        </span>
      </div>
    </div>
  );
}
