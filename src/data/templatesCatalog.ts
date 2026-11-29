import { TEMPLATES_CATALOG_PART_A } from "@/data/templatesCatalogPartA";
import { TEMPLATES_CATALOG_PART_B } from "@/data/templatesCatalogPartB";
import { TEMPLATES_CATALOG_KINA } from "@/data/templatesCatalogKina";
import { TEMPLATES_CATALOG_SUNNET } from "@/data/templatesCatalogSunnet";
import { TEMPLATES_CATALOG_WEDDING_SUITES } from "@/data/templatesCatalogWeddingSuites";
import type { InvitationTemplate } from "@/types/invite.types";

export const TEMPLATES_CATALOG: readonly InvitationTemplate[] = [
  ...TEMPLATES_CATALOG_PART_A,
  ...TEMPLATES_CATALOG_PART_B,
  ...TEMPLATES_CATALOG_KINA,
  ...TEMPLATES_CATALOG_SUNNET,
  ...TEMPLATES_CATALOG_WEDDING_SUITES,
];

export function getTemplateBySlug(slug: string): InvitationTemplate | null {
  return TEMPLATES_CATALOG.find((item) => item.slug === slug) ?? null;
}
