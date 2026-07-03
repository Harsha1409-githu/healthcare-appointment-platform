import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { useNearby } from "../hooks";
import NearbyCard from "./NearbyCard";

const viewAllRoutes = {
  DOCTOR: "/doctors",
  HOSPITAL: "/hospitals",
  LAB: "/patient/lab-tests",
  PHARMACY: "/patient/pharmacy",
  RADIOLOGY: "/patient/radiology",
};

export default function NearbySection({
  type,
  title,
  subtitle,
}) {
  const { data, loading, city } = useNearby(type);

  if (!loading && data.length === 0) return null;

  return (
    <section className="mt-4">
      <div className="mb-2 flex items-center justify-between px-4">
        <div>
          <h2 className="text-lg font-black text-slate-950">
            {title}
          </h2>
          <p className="text-xs font-semibold text-slate-500">
            {subtitle || `Near ${city}`}
          </p>
        </div>

        <Link
          to={viewAllRoutes[type] || "/home"}
          className="flex items-center text-xs font-black text-cyan-700"
        >
          View all
          <ChevronRight size={15} />
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {loading
          ? [1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 min-w-[210px] animate-pulse rounded-3xl bg-white"
              />
            ))
          : data.map((provider) => (
              <NearbyCard key={`${provider.type}-${provider.id}`} provider={provider} />
            ))}
      </div>
    </section>
  );
}
