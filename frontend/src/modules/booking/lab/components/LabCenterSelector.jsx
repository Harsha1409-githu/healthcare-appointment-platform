import {
  Building2,
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  Star,
} from "lucide-react";

const labCenters = [
  {
    id: "apollo-diagnostics",
    name: "Apollo Diagnostics",
    area: "Anna Nagar",
    distance: "2.1 km",
    rating: "4.8",
    reportTime: "24 hrs",
    verified: true,
  },
  {
    id: "thyrocare",
    name: "Thyrocare",
    area: "T. Nagar",
    distance: "3.4 km",
    rating: "4.7",
    reportTime: "24 hrs",
    verified: true,
  },
  {
    id: "metropolis",
    name: "Metropolis Healthcare",
    area: "Adyar",
    distance: "5.2 km",
    rating: "4.6",
    reportTime: "24-48 hrs",
    verified: true,
  },
];

export default function LabCenterSelector({
  selectedLabCenter,
  setSelectedLabCenter,
  city,
}) {
  return (
    <section className="space-y-3">
      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50">
            <Navigation className="text-cyan-600" size={22} />
          </div>

          <div>
            <p className="text-xs font-black text-cyan-700">
              NEARBY LAB CENTERS
            </p>
            <h2 className="mt-1 text-lg font-black text-slate-950">
              Choose your preferred lab
            </h2>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              Showing verified labs near {city || "your location"}.
            </p>
          </div>
        </div>
      </div>

      {labCenters.map((lab) => {
        const active = selectedLabCenter?.id === lab.id;

        return (
          <button
            key={lab.id}
            type="button"
            onClick={() => setSelectedLabCenter(lab)}
            className={`w-full rounded-3xl border p-4 text-left shadow-sm active:scale-[0.99] ${
              active
                ? "border-cyan-300 bg-cyan-50"
                : "border-slate-100 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    active ? "bg-cyan-600" : "bg-cyan-50"
                  }`}
                >
                  <Building2
                    className={active ? "text-white" : "text-cyan-600"}
                    size={23}
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="font-black text-slate-950">{lab.name}</h3>

                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <MapPin size={13} />
                    {lab.area} • {lab.distance}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-emerald-700">
                      <ShieldCheck size={11} />
                      Verified
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-amber-700">
                      <Star size={11} />
                      {lab.rating}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-cyan-700">
                      <Clock size={11} />
                      {lab.reportTime}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`mt-1 h-6 w-6 rounded-full border ${
                  active
                    ? "border-cyan-600 bg-cyan-600"
                    : "border-slate-300 bg-white"
                }`}
              />
            </div>
          </button>
        );
      })}
    </section>
  );
}
