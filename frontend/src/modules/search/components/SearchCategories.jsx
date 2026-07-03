import {
  Building2,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldPlus,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    label: "Doctors",
    subtitle: "Find specialists",
    icon: Stethoscope,
    route: "/doctors",
  },
  {
    label: "Hospitals",
    subtitle: "Nearby hospitals",
    icon: Building2,
    route: "/hospitals",
  },
  {
    label: "Lab Tests",
    subtitle: "Book diagnostics",
    icon: FlaskConical,
    route: "/patient/lab-tests",
  },
  {
    label: "Medicines",
    subtitle: "Order pharmacy",
    icon: Pill,
    route: "/patient/pharmacy",
  },
  {
    label: "Symptoms",
    subtitle: "AI health check",
    icon: HeartPulse,
    route: "/symptom-checker",
  },
  {
    label: "Emergency",
    subtitle: "Urgent care",
    icon: ShieldPlus,
    route: "/emergency",
  },
];

export default function SearchCategories() {
  const navigate = useNavigate();

  return (
    <section className="mt-5">
      <p className="mb-2 text-xs font-black uppercase text-slate-500">
        Browse Healthcare
      </p>

      <div className="grid grid-cols-2 gap-3">
        {categories.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.route)}
              className="rounded-3xl border border-slate-100 bg-white p-3 text-left shadow-sm active:scale-95"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50">
                <Icon className="text-cyan-600" size={20} />
              </div>

              <h3 className="mt-3 text-sm font-black text-slate-950">
                {item.label}
              </h3>

              <p className="mt-0.5 text-xs font-semibold text-slate-500">
                {item.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
