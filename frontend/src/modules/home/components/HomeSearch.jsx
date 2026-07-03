import { MapPin, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { LocationBottomSheet, useLocation } from "@/modules/location";

export default function HomeSearch() {
  const navigate = useNavigate();
  const trydocLocation = useLocation();

  const [search, setSearch] = useState("");
  const [showLocationSheet, setShowLocationSheet] = useState(false);

  const locationLabel = trydocLocation.area
    ? `${trydocLocation.area}`
    : trydocLocation.city || "Chennai";

  const submitSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (trydocLocation.city) {
      params.set("city", trydocLocation.city);
    }

    if (search.trim()) {
      params.set("search", search.trim());
    }

    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <section className="mt-4 px-4">
      <div className="mx-auto max-w-md">
        <form
          onSubmit={submitSearch}
          className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <button
            type="button"
            onClick={() => setShowLocationSheet(true)}
            className="flex h-14 max-w-[120px] shrink-0 items-center gap-1 border-r border-slate-200 px-3"
          >
            <MapPin size={16} className="shrink-0 text-cyan-600" />

            <span className="truncate text-sm font-black text-slate-800">
              {locationLabel}
            </span>
          </button>

          <div className="flex h-14 min-w-0 flex-1 items-center gap-2 px-3">
            <Search size={18} className="shrink-0 text-cyan-600" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctors, clinics, hospitals"
              className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
        </form>
      </div>

      <LocationBottomSheet
        open={showLocationSheet}
        city={trydocLocation.city}
        loading={trydocLocation.loading}
        onClose={() => setShowLocationSheet(false)}
        onDetect={() => {
          trydocLocation.detectLocation();
          setShowLocationSheet(false);
        }}
        onSelectCity={(city) => {
          trydocLocation.setCity(city);
        }}
      />
    </section>
  );
}