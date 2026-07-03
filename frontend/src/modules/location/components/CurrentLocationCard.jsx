import {
  CheckCircle2,
  LocateFixed,
  MapPin,
  RefreshCcw,
} from "lucide-react";

export default function CurrentLocationCard({
  city,
  area,
  permission,
  hasCoordinates,
  loading,
  onRefresh,
  onChooseCity,
}) {
  const locationLabel = area ? `${area}, ${city}` : city || "Choose location";

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50">
          <MapPin className="text-cyan-600" size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-black text-cyan-700">
            CURRENT LOCATION
          </p>

          <h2 className="mt-1 truncate text-lg font-black text-slate-950">
            {locationLabel}
          </h2>

          <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            {hasCoordinates ? (
              <>
                <CheckCircle2 size={14} className="text-emerald-600" />
                Location enabled
              </>
            ) : (
              <>
                <LocateFixed size={14} className="text-amber-600" />
                {permission === "denied"
                  ? "Location permission denied"
                  : "City selected manually"}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95 disabled:bg-slate-400"
        >
          <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
          {loading ? "Detecting" : "Refresh"}
        </button>

        <button
          type="button"
          onClick={onChooseCity}
          className="rounded-2xl bg-slate-50 py-3 text-sm font-black text-slate-700"
        >
          Change City
        </button>
      </div>
    </section>
  );
}
