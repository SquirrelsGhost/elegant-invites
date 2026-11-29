import type { ReactNode } from "react";
import KoskMiniature from "@/components/invite/ferman/KoskMiniature";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface FermanVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function FermanVenueScene(props: FermanVenueSceneProps) {
  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <KoskMiniature />

      <InviteReveal blur>
        <h2 className="vc-title vc-foil font-editorial">{props.venueName}</h2>
        <p className="vc-eyebrow vc-eyebrow-dim mt-5">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
      </InviteReveal>

      <InviteReveal>{props.actions}</InviteReveal>

      {props.dressCode && (
        <InviteReveal className="mt-20">
          <p className="vc-chapter">{props.dressCodeLabel}</p>
          <p className="font-editorial mt-5 text-3xl italic sm:text-4xl">{props.dressCode}</p>
        </InviteReveal>
      )}
      {props.note && (
        <InviteReveal>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed opacity-70">{props.note}</p>
        </InviteReveal>
      )}
    </section>
  );
}
