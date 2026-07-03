import {
  LocateFixed,
  MapPin,
  Navigation,
  ShieldCheck,
} from "lucide-react";

export default function LocationPermissionCard({
  loading = false,
  onDetect,
  onChooseCity,
}) {
  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50">
          <MapPin className="text-cyan-600" size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-black text-cyan-700">
            LOCATION ACCESS
          </p>

          <h2 className="mt-1 text-lg font-black text-slate-950">
            Find care near you
          </h2>

          <p className="mt-1 text-sm font-semibold leading-5 text-slate-500">
            Enable location to discover nearby doctors, hospitals, labs,
            pharmacies and emergency care.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <MiniFeature icon={Navigation} label="Nearby" />
        <MiniFeature icon={ShieldCheck} label="Verified" />
        <MiniFeature icon={LocateFixed} label="Fast" />
      </div>

      <div className="mt-4 space-y-2">
        <button
          type="button"
          onClick={onDetect}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95 disabled:bg-slate-400"
        >
          <LocateFixed size={18} />
          {loading ? "Detecting..." : "Allow Current Location"}
        </button>

        <button
          type="button"
          onClick={onChooseCity}
          className="flex w-full items-center justify-center rounded-2xl bg-slate-50 py-3 text-sm font-black text-slate-700"
        >
          Choose City Manually
        </button>
      </div>
    </section>
  );
}

function MiniFeature({ icon: Icon, label }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-2.5 text-center">
      <Icon className="mx-auto text-cyan-600" size={17} />
      <p className="mt-1 text-[10px] font-black text-slate-600">
        {label}
      </p>
    </div>
  );
}
