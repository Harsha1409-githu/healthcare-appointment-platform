import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatusChip from "../chips/StatusChip";

export default function SummaryCard({
  icon: Icon,
  title,
  subtitle,
  items = [],
  itemLimit = 3,
  status,
  state,
  badge,
  to = "#",
  actionLabel = "View",
  className = "",
}) {
  const visibleItems = items.slice(0, itemLimit);
  const remaining = Math.max(0, items.length - itemLimit);

  return (
    <Link
  to={to}
  state={state}
  className={`block rounded-3xl border border-slate-100 bg-slate-50 p-3 transition active:scale-95 ${className}`}
>
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-cyan-600">
          {Icon && <Icon size={21} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-black text-slate-950">
                {title}
              </h3>

              {subtitle && (
                <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="shrink-0">
              {status ? <StatusChip status={status} /> : badge ? (
                <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-black text-cyan-700">
                  {badge}
                </span>
              ) : null}
            </div>
          </div>

          {visibleItems.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {visibleItems.map((item) => (
                <span
                  key={typeof item === "string" ? item : item.name}
                  className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-slate-600"
                >
                  {typeof item === "string" ? item : item.name}
                </span>
              ))}

              {remaining > 0 && (
                <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-black text-cyan-700">
                  +{remaining} more
                </span>
              )}
            </div>
          )}

          <div className="mt-3 flex items-center gap-1 text-xs font-black text-cyan-700">
            {actionLabel}
            <ChevronRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}
