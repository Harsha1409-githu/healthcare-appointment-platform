import { ArrowLeft, Search, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecentSearches from "../components/RecentSearches";
import SearchCategories from "../components/SearchCategories";
import SearchSuggestions from "../components/SearchSuggestions";
import SearchResults from "../components/SearchResults";
import { useSearch } from "@/modules/search";
export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(() => {
  return JSON.parse(localStorage.getItem("trydocRecentSearches") || "[]");
});

const saveRecentSearch = (value) => {
  const next = [
    value,
    ...recentSearches.filter((item) => item !== value),
  ].slice(0, 5);

  setRecentSearches(next);
  localStorage.setItem("trydocRecentSearches", JSON.stringify(next));
};
  const submitSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;
    saveRecentSearch(query.trim());
    navigate(`/doctors?search=${encodeURIComponent(query.trim())}`);
  };

  const { results, loading } = useSearch(query);

  return (
    <main className="min-h-screen bg-[#f4fbff] px-4 pt-4 pb-24">
      <div className="mx-auto max-w-md">
        <form onSubmit={submitSearch} className="flex items-center gap-3">
          <button
            type="button"
            
            onClick={() => navigate(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white px-3 py-3 shadow-sm">
            <Search size={18} className="text-cyan-600" />

            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctors, labs, medicines..."
              className="w-full bg-transparent text-sm outline-none"
            />

            {query && (
              <button type="button" onClick={() => setQuery("")}>
                <X size={16} className="text-slate-400" />
              </button>
            )}
          </div>
        </form>

  {query.trim() ? (
 <SearchResults
  results={results}
  loading={loading}
  onResultClick={saveRecentSearch}
/>
) : (
  <>
    <RecentSearches
      searches={recentSearches}
      onClear={() => {
        setRecentSearches([]);
        localStorage.removeItem("trydocRecentSearches");
      }}
    />

    <SearchSuggestions />

    <SearchCategories />
  </>
)}
      </div>
    </main>
  );
}