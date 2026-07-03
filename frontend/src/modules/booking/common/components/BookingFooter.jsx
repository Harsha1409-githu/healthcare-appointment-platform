import { IndianRupee, Loader2 } from "lucide-react";

export default function BookingFooter({
  amount = 0,
  count = 0,
  label = "Continue",
  backLabel = "Back",
  loading = false,
  disabled = false,
  showBack = false,
  onBack,
  onClick,
}) {
  return (
    <div className="fixed bottom-24 left-0 right-0 z-40 px-4">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              type="button"
              onClick={onBack}
              disabled={loading}
              className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-black text-slate-700"
            >
              {backLabel}
            </button>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-slate-500">
              {count} selected
            </p>

            <div className="flex items-center text-lg font-black text-slate-950">
              <IndianRupee size={16} />
              {amount}
            </div>
          </div>

          <button
            type="button"
            onClick={onClick}
            disabled={loading || disabled}
            className="flex-1 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95 disabled:bg-slate-400"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                Processing
              </span>
            ) : (
              label
            )}
          </button>
        </div>
      </div>
    </div>
  );
}