export function ListPanel({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="light-panel p-8">
      <h3 className="font-display text-3xl text-ink">{title}</h3>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 px-4 py-4 text-steel">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
