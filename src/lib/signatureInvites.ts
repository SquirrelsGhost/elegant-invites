/** Template slugs that have a bespoke full-screen guest experience on `/i/[slug]`. */
export const SIGNATURE_INVITE_SLUGS = ["velvet-champagne-wedding", "istanbul-imperial-sunnet", "amalfi-botanical-wedding", "obsidian-gold-engagement", "atelier-minimal-wedding", "soiree-noir-vip", "bosphorus-kina-ruby", "desert-pearl-wedding", "zumrut-bohca-kina", "gul-bahcesi-kina", "terracotta-henna-kina", "sehzade-ferman-sunnet", "cappadocia-dawn-sunnet", "hayal-perdesi-sunnet", "alhambra-sapphire-wedding", "peony-aquarelle-wedding", "opaline-aura-wedding"] as const;

export function hasSignatureInvite(templateSlug: string): boolean {
  return (SIGNATURE_INVITE_SLUGS as readonly string[]).includes(templateSlug);
}
