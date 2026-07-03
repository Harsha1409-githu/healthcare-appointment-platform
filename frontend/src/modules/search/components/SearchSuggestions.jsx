import {
  Building2,
  FlaskConical,
  HeartPulse,
  Pill,
  Search,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const suggestions = [
  { label: "Cardiologist", type: "Doctor", icon: HeartPulse, route: "/doctors?search=Cardiology" },
  { label: "General Physician", type: "Doctor", icon: Stethoscope, route: "/doctors?search=General Physician" },
  { label: "Apollo Hospital", type: "Hospital", icon: Building2, route: "/hospitals?search=Apollo" },
  { label: "CBC Test", type: "Lab Test", icon: FlaskConical, route: "/patient/lab-tests" },
  { label: "Medicines", type: "Pharmacy", icon: Pill, route: "/patient/pharmacy" },
];

export default function SearchSuggestions() {
  const navigate = useNavigate();

  return (
    <section className="mt-5">
      <p className="mb-2 text-xs font-black uppercase text-slate-500">
        Popular Searches
      </p>

      <div className="space-y-2">
        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.route)}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50">
                <Icon className="text-cyan-600" size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-black text-slate-950">{item.label}</p>
                <p className="text-xs font-semibold text-slate-500">
                  {item.type}
                </p>
              </div>

              <Search size={16} className="text-slate-400" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
