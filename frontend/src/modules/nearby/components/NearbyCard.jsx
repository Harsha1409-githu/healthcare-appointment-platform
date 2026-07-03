import {
  Building2,
  ChevronRight,
  FlaskConical,
  MapPin,
  Pill,
  Star,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";

const icons = {
  DOCTOR: Stethoscope,
  HOSPITAL: Building2,
  LAB: FlaskConical,
  PHARMACY: Pill,
  RADIOLOGY: Building2,
};

const routes = {
  DOCTOR: "/doctors",
  HOSPITAL: "/hospitals",
  LAB: "/patient/lab-tests",
  PHARMACY: "/patient/pharmacy",
  RADIOLOGY: "/patient/radiology",
};

export default function NearbyCard({ provider }) {
  const Icon = icons[provider.type] || Building2;

  return (
    <Link
      to={routes[provider.type] || "/home"}
      className="block min-w-[210px] rounded-3xl border border-slate-100 bg-white p-3 shadow-sm active:scale-95"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-cyan-50">
          {provider.image ? (
            <img
              src={provider.image}
              alt={provider.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Icon className="text-cyan-600" size={22} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-black text-slate-950">
            {provider.name}
          </h3>

          <p className="truncate text-xs font-semibold text-slate-500">
            {provider.subtitle}
          </p>

          <p className="mt-1 flex items-center gap-1 truncate text-[11px] font-bold text-slate-500">
            <MapPin size={12} className="text-cyan-600" />
            {provider.area || provider.city || "Nearby"}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-black text-amber-700">
          <Star size={11} />
          {provider.rating || "4.5"}
        </span>

        <span className="text-[10px] font-black text-cyan-700">
          {provider.distance || "Nearby"}
        </span>

        <ChevronRight size={16} className="text-slate-400" />
      </div>
    </Link>
  );
}
