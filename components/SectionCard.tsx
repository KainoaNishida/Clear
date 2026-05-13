type SectionCardProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export function SectionCard({ id, eyebrow, title, children }: SectionCardProps) {
  return (
    <section
      className="scroll-mt-6 rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-7"
      id={id}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-2xl leading-tight text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
