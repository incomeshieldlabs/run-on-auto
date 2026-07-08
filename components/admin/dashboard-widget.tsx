export function DashboardWidget({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail?: string;
}) {
  return (
    <div className="light-panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-slateblue">{label}</p>
      <p className="mt-4 font-display text-5xl text-ink">{value}</p>
      {detail ? <p className="mt-3 text-sm text-steel">{detail}</p> : null}
    </div>
  );
}
