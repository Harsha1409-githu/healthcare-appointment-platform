import {
  CalendarDays,
  ChevronRight,
  CircleCheckBig,
} from "lucide-react";

const todaySlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
];

export default function ProviderAvailability({ provider }) {
  return (
    <section className="rounded-[28px] border border-slate-100 bg-white shadow-sm overflow-hidden">

      <div className="flex items-center justify-between px-5 pt-5">

        <div>
          <h2 className="text-xl font-black text-slate-900">
            Available Today
          </h2>

          <p className="mt-1 text-sm text-emerald-600 font-semibold">
            Next available in 15 mins
          </p>

        </div>

        <button className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center">
          <ChevronRight size={18} />
        </button>

      </div>

      <div className="px-5 mt-5 flex items-center gap-2 text-sm text-emerald-700 font-bold">
        <CircleCheckBig size={18} />
        Consultation Available
      </div>

      <div className="grid grid-cols-3 gap-3 p-5">

        {todaySlots.map((slot, index) => (

          <button
            key={slot}
            className={`rounded-2xl py-3 text-sm font-black transition
            ${
              index === 2
                ? "bg-cyan-600 text-white shadow-lg"
                : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100"
            }`}
          >
            {slot}
          </button>

        ))}

      </div>

      <div className="px-5 pb-5">

        <button className="w-full rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition">
          View All Slots
        </button>

      </div>

    </section>
  );
}