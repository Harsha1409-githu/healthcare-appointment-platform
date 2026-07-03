import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const navigate = useNavigate();

  return (
    <section className="mt-4 px-4">
      <div className="mx-auto max-w-md">
        <button
          type="button"
          onClick={() => navigate("/search")}
          className="flex w-full items-center gap-3 rounded-3xl border border-slate-100 bg-white p-4 text-left shadow-sm active:scale-[0.99]"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50">
            <Search className="text-cyan-600" size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-black text-slate-950">
              Search Healthcare
            </h3>
            <p className="truncate text-xs font-semibold text-slate-500">
              Doctors • Hospitals • Labs • Medicines
            </p>
          </div>
        </button>
      </div>
    </section>
  );
}
