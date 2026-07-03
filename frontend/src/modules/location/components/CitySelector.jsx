import {
  Check,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

const DEFAULT_CITIES = [
  "Chennai",
  "Bangalore",
  "Hyderabad",
  "Mumbai",
  "Delhi",
  "Pune",
  "Kolkata",
  "Coimbatore",
  "Madurai",
  "Vijayawada",
];

export default function CitySelector({
  city,
  cities = DEFAULT_CITIES,
  onSelect,
  onClose,
}) {
  const [search, setSearch] = useState("");

  const filteredCities = useMemo(() => {
    return cities.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [cities, search]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end bg-black/40">
      <div className="w-full rounded-t-[2rem] bg-white p-4 pb-6">
        <div className="mx-auto max-w-md">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-950">
              Choose City
            </h2>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
            <Search className="shrink-0 text-cyan-600" size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search city"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="mt-4 max-h-[55vh] space-y-2 overflow-y-auto">
            {filteredCities.map((item) => {
              const active = city === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelect(item)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${
                    active
                      ? "border-cyan-200 bg-cyan-50"
                      : "border-slate-100 bg-slate-50"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-100 bg-white">
                    <MapPin className="text-cyan-600" size={20} />
                  </div>

                  <h3 className="flex-1 font-black text-slate-950">
                    {item}
                  </h3>

                  {active && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-600">
                      <Check className="text-white" size={16} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
