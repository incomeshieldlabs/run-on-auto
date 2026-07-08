export function MetricsGrid({
  items,
  light = false,
}: {
  items: string[];
  light?: boolean;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div
          key={item}
          className={`rounded-[24px] border px-5 py-6 ${
            light ? "border-slate-200 bg-white text-ink" : "border-white/10 bg-white/5 text-white"
          }`}
        >
          <p className={`text-sm leading-6 ${light ? "text-steel" : "text-slate-200"}`}>{item}</p>
        </div>
      ))}
    </div>
  );
}
