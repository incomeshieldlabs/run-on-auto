export function Timeline({
  items,
  light = false,
}: {
  items: string[];
  light?: boolean;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={`${item}-${index}`}
          className={`grid grid-cols-[56px_1fr] gap-4 rounded-[24px] border p-5 ${
            light ? "border-slate-200 bg-white" : "border-white/10 bg-white/5"
          }`}
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-semibold ${
              light ? "bg-ink text-white" : "bg-white/10 text-cyan"
            }`}
          >
            {index + 1}
          </div>
          <p className={`leading-7 ${light ? "text-steel" : "text-slate-200"}`}>{item}</p>
        </div>
      ))}
    </div>
  );
}
