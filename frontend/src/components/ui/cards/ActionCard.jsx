import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ActionCard({
  icon: Icon,
  title,
  subtitle,
  to = "#",
  badge,
  className = "",
}) {
  return (
    <Link
      to={to}
      className={`group block rounded-3xl border border-slate-100 bg-slate-50 p-3 transition active:scale-95 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-cyan-600">
          {Icon && <Icon size={19} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-black text-slate-950">
              {title}
            </p>

            {badge && (
              <span className="shrink-0 rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-black text-cyan-700">
                {badge}
              </span>
            )}
          </div>

          {subtitle && (
            <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        <ChevronRight
          size={18}
          className="shrink-0 text-slate-400 transition group-active:translate-x-0.5"
        />
      </div>
    </Link>
  );
}
