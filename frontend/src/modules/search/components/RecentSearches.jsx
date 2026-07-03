import { Clock, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function RecentSearches({ searches = [], onClear }) {
  const navigate = useNavigate();

  if (!searches.length) return null;

  return (
    <section className="mt-5">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-black uppercase text-slate-500">
          Recent Searches
        </p>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-black text-cyan-700"
        >
          Clear
        </button>
      </div>

      <div className="space-y-2">
        {searches.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => navigate(`/doctors?search=${encodeURIComponent(item)}`)}
            className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50">
              <Clock size={16} className="text-slate-500" />
            </div>

            <span className="flex-1 font-bold text-slate-800">
              {item}
            </span>

            <X size={15} className="text-slate-300" />
          </button>
        ))}
      </div>
    </section>
  );
}
