export default function InfoTile({ icon: Icon, text, full = false }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-3 py-2 text-slate-600 ${
        full ? "mt-2 text-xs" : "text-xs"
      }`}
    >
      {Icon && <Icon size={15} className="shrink-0 text-cyan-600" />}
      <span className="truncate">{text || "-"}</span>
    </div>
  );
}
