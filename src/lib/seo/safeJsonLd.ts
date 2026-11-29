/**
 * Serializes JSON-LD safely for inline `<script type="application/ld+json">` tags,
 * neutralizing `</script>` breakout attempts and unsafe HTML angle brackets.
 */
export function serializeSafeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
