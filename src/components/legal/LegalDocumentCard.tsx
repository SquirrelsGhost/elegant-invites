interface LegalDocumentCardProps {
  title: string;
  paragraphs: readonly string[];
}

export default function LegalDocumentCard({ title, paragraphs }: LegalDocumentCardProps) {
  return (
    <article className="mx-auto max-w-3xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
      <h1 className="font-editorial text-4xl font-semibold text-[var(--ink)]">{title}</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--ink-muted)]">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </article>
  );
}
