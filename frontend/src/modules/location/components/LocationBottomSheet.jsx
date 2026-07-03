import {
  ChevronRight,
  LocateFixed,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { useState } from "react";

const POPULAR_CITIES = [
  "Chennai",
  "Bangalore",
  "Hyderabad",
  "Mumbai",
  "Delhi",
  "Pune",
  "Coimbatore",
  "Kolkata",
];

export default function LocationBottomSheet({
  open,
  city,
  loading,
  onClose,
  onDetect,
  onSelectCity,
}) {
  const [search, setSearch] = useState("");

  if (!open) return null;

  const cities = POPULAR_CITIES.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
      />

      <div className="fixed bottom-0 left-0 right-0 z-[100] rounded-t-[2rem] bg-white shadow-2xl">
        <div className="mx-auto max-w-md p-5 pb-8">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black">
              Choose Location
            </h2>

            <button
              onClick={onClose}
              className="rounded-full bg-slate-100 p-2"
            >
              <X size={18}/>
            </button>
          </div>

          <button
            onClick={onDetect}
            className="mb-4 flex w-full items-center gap-4 rounded-3xl border border-cyan-100 bg-cyan-50 p-4"
          >
            <div className="rounded-2xl bg-white p-3">
              <LocateFixed className="text-cyan-600"/>
            </div>

            <div className="flex-1 text-left">
              <p className="font-black">
                {loading
                  ? "Detecting location..."
                  : "Use Current Location"}
              </p>

              <p className="text-xs text-slate-500">
                GPS based nearby services
              </p>
            </div>

            <ChevronRight size={18}/>
          </button>

          <div className="mb-4 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
            <Search
              className="text-slate-500"
              size={18}
            />

            <input
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              placeholder="Search city"
              className="w-full bg-transparent outline-none"
            />
          </div>

          <div className="max-h-[45vh] overflow-y-auto">
            {cities.map((item)=>(
              <button
                key={item}
                onClick={()=>{
                  onSelectCity(item);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-2xl p-3 ${
                  city===item
                    ? "bg-cyan-50"
                    : "hover:bg-slate-50"
                }`}
              >
                <MapPin
                  size={18}
                  className="text-cyan-600"
                />

                <span className="flex-1 text-left font-bold">
                  {item}
                </span>

                {city===item && (
                  <div className="h-2.5 w-2.5 rounded-full bg-cyan-600"/>
                )}
              </button>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
