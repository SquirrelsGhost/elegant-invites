import type { SuiteFace, SuiteFaceKind } from "@/components/home/themes/suiteFaces";

function face(kind: SuiteFaceKind, ink: string, accent: string, onAccent: string, frame: string, nameClass: string): SuiteFace {
  return { kind, ink, accent, onAccent, frame, nameClass };
}

/** Faces for the signature suites added after the first five; same contract as SUITE_FACES. */
export const EXTRA_SUITE_FACES: Readonly<Record<string, SuiteFace>> = {
  "soiree-noir-vip": face("soiree", "#F4EFEA", "#C99E67", "#141114", "rgba(201, 158, 103, 0.45)", "hx-name-gold"),
  "bosphorus-kina-ruby": face("kina", "#F8E9DA", "#E0BC78", "#3A0D16", "rgba(224, 188, 120, 0.5)", "hx-name-gold"),
  "desert-pearl-wedding": face("desert", "#FBF1E6", "#F3D2A4", "#3B1D2A", "rgba(243, 210, 164, 0.45)", "hx-name-pearl"),
  "zumrut-bohca-kina": face("bohca", "#F3ECD6", "#D9B872", "#082019", "rgba(217, 184, 114, 0.5)", "hx-name-gold"),
  "gul-bahcesi-kina": face("gul", "#4A1524", "#B5475E", "#FFFFFF", "rgba(181, 71, 94, 0.3)", "hx-name-rose"),
  "terracotta-henna-kina": face("henna", "#FBEEDD", "#F6D9B8", "#7A3118", "rgba(246, 217, 184, 0.45)", "hx-name-cream"),
  "sehzade-ferman-sunnet": face("ferman", "#14244A", "#A67C2E", "#FFFFFF", "rgba(166, 124, 46, 0.55)", "hx-name-lapis"),
  "cappadocia-dawn-sunnet": face("balloon", "#232B52", "#C9583F", "#FFFFFF", "rgba(255, 255, 255, 0.6)", "hx-name-dusk"),
  "hayal-perdesi-sunnet": face("perde", "#2A1410", "#B4472E", "#FFFFFF", "rgba(74, 36, 20, 0.85)", "hx-name-ember"),
  "alhambra-sapphire-wedding": face("alhambra", "#F3EBDA", "#E0B872", "#0B1533", "rgba(224, 184, 114, 0.5)", "hx-name-gold"),
  "peony-aquarelle-wedding": face("peony", "#3A2B30", "#B9606F", "#FFFFFF", "rgba(185, 96, 111, 0.3)", "hx-name-peony"),
  "opaline-aura-wedding": face("opaline", "#1F1B3A", "#6B5BD6", "#FFFFFF", "rgba(255, 255, 255, 0.75)", "hx-name-aura"),
};
