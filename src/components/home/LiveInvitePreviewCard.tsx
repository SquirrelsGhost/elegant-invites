import LuxuryInviteExperience from "@/components/invite/LuxuryInviteExperience";
import { templateToExperienceData } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import type { InvitationTemplate } from "@/types/invite.types";

interface LiveInvitePreviewCardProps {
  template: InvitationTemplate;
  locale?: Locale;
  startOpened?: boolean;
}

export default function LiveInvitePreviewCard({
  template,
  locale = "EN",
  startOpened = false,
}: LiveInvitePreviewCardProps) {
  const experience = templateToExperienceData(template, locale);
  return <LuxuryInviteExperience data={experience} startOpened={startOpened} />;
}
