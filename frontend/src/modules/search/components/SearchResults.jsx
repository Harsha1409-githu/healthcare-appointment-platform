import {
  Building2,
  ChevronRight,
  FlaskConical,
  HeartPulse,
  Pill,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const icons = {
  doctors: Stethoscope,
  hospitals: Building2,
  labs: FlaskConical,
  medicines: Pill,
  symptoms: HeartPulse,
};

const labels = {
  doctors: "Doctors",
  hospitals: "Hospitals",
  labs: "Lab Tests",
  medicines: "Medicines",
  symptoms: "Symptoms",
};

export default function SearchResults({
  results,
  loading,
  onResultClick,
}) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <section className="mt-5 space-y-2">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-16 animate-pulse rounded-2xl bg-white"
          />
        ))}
      </section>
    );
  }

  const groups = Object.entries(results || {}).filter(
    ([, items]) => Array.isArray(items) && items.length > 0
  );

  if (groups.length === 0) return null;

  return (
    <section className="mt-5 space-y-5">
      {groups.map(([group, items]) => {
        const Icon = icons[group] || Stethoscope;

        return (
          <div key={group}>
            <p className="mb-2 text-xs font-black uppercase text-slate-500">
              {labels[group] || group}
            </p>

            <div className="space-y-2">
              {items.map((item) => (
                <button
                  key={`${group}-${item.id}`}
                  type="button"
                  onClick={() => {
  onResultClick?.(item.title);
  navigate(item.route);
}}
                  className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm active:scale-[0.99]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50">
                    <Icon className="text-cyan-600" size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-black text-slate-950">
                      {item.title}
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>

                  <ChevronRight size={17} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
