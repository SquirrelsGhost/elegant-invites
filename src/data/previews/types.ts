import type { InvitationScheduleItem } from "@/types/invite.types";

export interface LocalizedPreviewPatch {
  hostsLine?: string;
  headline: string;
  timeLabel: string;
  venueCity?: string;
  dressCode: string;
  note: string;
  schedule: readonly InvitationScheduleItem[];
}
