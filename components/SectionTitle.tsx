export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header>
      <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">{title}</h2>
      {subtitle && <p className="text-stone-600 mt-1">{subtitle}</p>}
    </header>
  );
}
