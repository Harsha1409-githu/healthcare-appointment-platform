import {
  CalendarDays,
  ChevronRight,
  HeartPulse,
  Stethoscope,
  Waves,
} from "lucide-react";

const icons = [Waves, HeartPulse, Stethoscope, CalendarDays];

export default function ProviderServices({ provider }) {
  const services =
    provider?.services || ["ECG", "Heart Check-up", "Consultation", "Follow-up"];

  return (
    <section className="rounded-[1.75rem] border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-slate-950">Services</h2>

        <button className="flex items-center gap-1 text-xs font-black text-cyan-700">
          View all <ChevronRight size={16} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {services.slice(0, 4).map((service, index) => {
          const Icon = icons[index] || Stethoscope;

          return (
            <div
              key={service}
              className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-50 px-3 py-3 text-sm font-black text-cyan-700"
            >
              <Icon size={19} />
              {service}
            </div>
          );
        })}
      </div>
    </section>
  );
}