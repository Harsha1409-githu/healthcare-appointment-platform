import {
  Building2,
  Car,
  ChevronRight,
  MapPin,
  Navigation,
  ParkingCircle,
  ShieldCheck,
} from "lucide-react";

export default function ProviderLocation({ provider }) {
  const hospitalName =
    provider?.meta?.hospitalName || "Apollo Hospital, Anna Nagar";

  const address =
    provider?.address ||
    provider?.area ||
    "Anna Nagar, Chennai";

  const openMaps = () => {
    const query = encodeURIComponent(`${hospitalName} ${address}`);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank"
    );
  };

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">
      <div className="flex items-center justify-between px-5 pt-5">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            Location
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Hospital and directions
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="px-5 pt-5">
        <div className="relative h-36 overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-100 via-sky-100 to-emerald-100">
          <div className="absolute left-6 top-6 h-20 w-20 rounded-full bg-white/70 blur-xl" />
          <div className="absolute bottom-4 right-6 h-24 w-24 rounded-full bg-cyan-300/40 blur-2xl" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-600 shadow-lg">
              <MapPin size={30} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="rounded-3xl bg-slate-50 p-4">
          <div className="flex gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white">
              <Building2 size={22} className="text-cyan-600" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-base font-black text-slate-950">
                {hospitalName}
              </h3>

              <p className="mt-1 text-sm font-semibold leading-5 text-slate-500">
                {address}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <MiniInfo icon={Car} title="ETA" value="8 mins" />
            <MiniInfo icon={Navigation} title="Away" value={provider?.distance || "850 m"} />
            <MiniInfo icon={ParkingCircle} title="Parking" value="Yes" />
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-700">
          <ShieldCheck size={15} />
          Wheelchair accessible and verified hospital location
        </div>

        <button
          type="button"
          onClick={openMaps}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95"
        >
          <Navigation size={17} />
          Get Directions
        </button>
      </div>
    </section>
  );
}

function MiniInfo({ icon: Icon, title, value }) {
  return (
    <div className="rounded-2xl bg-white p-3 text-center">
      <Icon size={17} className="mx-auto text-cyan-600" />

      <p className="mt-1 text-xs font-black text-slate-950">
        {value}
      </p>

      <p className="mt-0.5 text-[10px] font-bold text-slate-500">
        {title}
      </p>
    </div>
  );
}