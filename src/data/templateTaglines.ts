import { TEMPLATE_TAGLINES_A } from "@/data/templateTaglinesA";
import { TEMPLATE_TAGLINES_B } from "@/data/templateTaglinesB";
import type { Locale } from "@/lib/localeCatalog";

export const TEMPLATE_TAGLINES: Record<string, Record<Locale, string>> = {
  ...TEMPLATE_TAGLINES_A,
  ...TEMPLATE_TAGLINES_B,
};
