import {
  CalendarDays,
  ChevronRight,
  CircleCheckBig,
} from "lucide-react";

export default function ProviderAvailability({ provider }) {
  const slots = provider?.slots || [];
  const visibleSlots = slots.slice(0, 6);

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">
      <div className="flex items-center justify-between px-5 pt-5">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            Available Today
          </h2>

          <p className="mt-1 text-sm font-semibold text-emerald-600">
            {slots.length > 0
              ? `${slots.length} slots available`
              : "No slots available today"}
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2 px-5 text-sm font-bold text-emerald-700">
        <CircleCheckBig size={18} />
        {slots.length > 0 ? "Consultation Available" : "Check again later"}
      </div>

      {slots.length > 0 ? (
        <div className="grid grid-cols-3 gap-3 p-5">
          {visibleSlots.map((slot, index) => (
            <button
              key={slot.id || `${slot.date}-${slot.startTime}`}
              className={`rounded-2xl py-3 text-sm font-black transition ${
                index === 0
                  ? "bg-cyan-600 text-white shadow-lg"
                  : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100"
              }`}
            >
              {slot.startTime}
            </button>
          ))}
        </div>
      ) : (
        <div className="p-5">
          <div className="rounded-3xl border border-dashed border-slate-200 p-5 text-center">
            <CalendarDays className="mx-auto text-cyan-600" size={30} />
            <p className="mt-3 font-black text-slate-950">
              No slots found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another consultation type or check again later.
            </p>
          </div>
        </div>
      )}

      {slots.length > 6 && (
        <div className="px-5 pb-5">
          <button className="w-full rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
            View All Slots
          </button>
        </div>
      )}
    </section>
  );
}