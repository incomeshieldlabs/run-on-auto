import { FaqItem } from "@/lib/site-content";

export function FaqList({
  items,
  light = false,
}: {
  items: FaqItem[];
  light?: boolean;
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.question}
          className={light ? "light-panel p-7" : "glass-panel p-7"}
        >
          <h3 className={`text-xl font-semibold ${light ? "text-ink" : "text-white"}`}>
            {item.question}
          </h3>
          <p className={`mt-3 leading-7 ${light ? "text-steel" : "text-slate-200"}`}>{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
