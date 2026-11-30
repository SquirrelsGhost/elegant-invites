import { ImageResponse } from "next/og";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { recordToExperienceData, templateToExperienceData } from "@/lib/inviteUtils";
import { InvitationStore } from "@/services/invites/InvitationStore";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphInviteImage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);
  const dbInvite = tpl ? null : await InvitationStore.findBySlug(slug);

  const data =
    dbInvite && dbInvite.published
      ? recordToExperienceData(dbInvite)
      : templateToExperienceData(tpl ?? TEMPLATES_CATALOG[0], "EN");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: data.envelopeBg,
          padding: 40,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: data.palette.surface,
            color: data.palette.ink,
            border: `2px solid ${data.palette.border}`,
            borderRadius: 28,
            padding: "48px 64px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: data.palette.accent,
            }}
          >
            {data.monogram}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
              {data.hostsLine}
            </div>
            <div
              style={{
                display: "flex",
                width: 96,
                height: 2,
                backgroundColor: data.palette.accent,
                marginTop: 28,
                marginBottom: 24,
              }}
            />
            <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>{data.dateLabel}</div>
            <div style={{ display: "flex", fontSize: 22, opacity: 0.78, marginTop: 10 }}>
              {data.venueName} · {data.venueCity}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 15,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: data.palette.accent,
            }}
          >
            {data.whiteLabel ? data.venueCity : "ELEGANT INVITES · TAP TO OPEN"}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
