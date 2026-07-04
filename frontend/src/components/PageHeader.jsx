import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PageHeader({ title, subtitle, rightAction, showBack = true }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#f4fbff]/95 backdrop-blur-xl border-b border-slate-100">
      <div className="mx-auto max-w-md px-4 py-3 flex items-center gap-3">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white border border-slate-100 shadow-sm active:scale-95"
          >
            <ArrowLeft size={20} className="text-slate-800" />
          </button>
        )}

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-black text-slate-950">
            {title}
          </h1>

          {subtitle && (
            <p className="truncate text-xs font-semibold text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        {rightAction}
      </div>
    </header>
  );
}