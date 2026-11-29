import { serializeSafeJsonLd } from "@/lib/seo/safeJsonLd";

interface JsonLdScriptProps {
  data: unknown;
}

export default function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeSafeJsonLd(data) }}
    />
  );
}
