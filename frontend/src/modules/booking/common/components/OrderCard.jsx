import { ChevronDown, ChevronRight, IndianRupee, PackageCheck } from "lucide-react";
import StatusBadge from "./StatusBadge";

export default function OrderCard({
  orderNumber,
  title,
  subtitle,
  amount,
  status,
  expanded,
  onToggle,
  children,
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <button type="button" onClick={onToggle} className="w-full p-4 text-left">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {orderNumber && (
              <p className="text-[11px] font-black text-cyan-700">
                {orderNumber}
              </p>
            )}

            <h3 className="mt-1 text-lg font-black text-slate-950">
              {title}
            </h3>

            {subtitle && (
              <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>

          <div className="shrink-0 text-right">
            <div className="flex items-center justify-end text-lg font-black text-slate-950">
              <IndianRupee size={15} />
              {amount || 0}
            </div>

            <div className="mt-2">
              <StatusBadge status={status} />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-slate-500">
            <PackageCheck size={14} className="shrink-0 text-cyan-600" />
            <span className="truncate">Booking details</span>
          </div>

          {expanded ? (
            <ChevronDown size={18} className="text-slate-400" />
          ) : (
            <ChevronRight size={18} className="text-slate-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
          {children}
        </div>
      )}
    </div>
  );
}
