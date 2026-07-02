import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatusChip from "../chips/StatusChip";

export default function ActivityItem({
  icon: Icon,
  title,
  subtitle,
  time,
  status,
  to,
  active = false,
  children,
  className = "",
}) {
  const content = (
    <div
      className={`flex items-center gap-3 rounded-3xl border border-slate-100 bg-slate-50 p-3 active:scale-[0.99] ${className}`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
          active ? "bg-cyan-600 text-white" : "bg-white text-cyan-600"
        }`}
      >
        {Icon && <Icon size={18} />}
      </div>

      <div className="min-w-0 flex-1">
        {time && (
          <p className="mb-0.5 text-[10px] font-black uppercase text-cyan-700">
            {time}
          </p>
        )}

        <p className="truncate text-sm font-black text-slate-950">
          {title}
        </p>

        {subtitle && (
          <p className="truncate text-xs font-semibold text-slate-500">
            {subtitle}
          </p>
        )}

        {children && <div className="mt-2">{children}</div>}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {status && <StatusChip status={status} />}

        {to && <ChevronRight className="text-slate-400" size={18} />}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
