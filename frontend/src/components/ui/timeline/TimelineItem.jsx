import TimelineConnector from "./TimelineConnector";

export default function TimelineItem({
  icon: Icon,
  title,
  subtitle,
  time,
  status,
  last = false,
  active = false,
  children,
}) {
  return (
    <div className="relative flex gap-3 pb-4">
      {!last && <TimelineConnector active={active} />}

      <div
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
          active
            ? "border-cyan-100 bg-cyan-50 text-cyan-600"
            : "border-slate-100 bg-white text-slate-400"
        }`}
      >
        {Icon && <Icon size={18} />}
      </div>

      <div className="min-w-0 flex-1 rounded-3xl border border-slate-100 bg-slate-50 p-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {time && (
              <p className="mb-1 text-[10px] font-black uppercase text-cyan-700">
                {time}
              </p>
            )}

            <h3 className="truncate text-sm font-black text-slate-950">
              {title}
            </h3>

            {subtitle && (
              <p className="mt-1 truncate text-xs font-semibold text-slate-500">
                {subtitle}
              </p>
            )}
          </div>

          {status && (
            <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-slate-500">
              {status}
            </span>
          )}
        </div>

        {children && <div className="mt-2">{children}</div>}
      </div>
    </div>
  );
}
