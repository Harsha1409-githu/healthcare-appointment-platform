import {
  Search,
  FlaskConical,
} from "lucide-react";

export default function LabTestSelector({
  search,
  setSearch,
  categories,
  categoryFilter,
  setCategoryFilter,
  filteredTests,
  selectedTests,
  toggleTest,
  TestCard,
}) {
  return (
    <>
      <section className="bg-white rounded-3xl border border-slate-100 shadow-sm p-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-3">
          <Search
            className="text-cyan-600 shrink-0"
            size={17}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tests"
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto mt-3 pb-1 no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setCategoryFilter(category)
              }
              className={`shrink-0 px-3 py-2 rounded-full text-xs font-black border ${
                categoryFilter === category
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              {category === "ALL"
                ? "All"
                : category}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 mt-3">
        {filteredTests.length === 0 ? (
          <div className="col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 text-center">
            <FlaskConical
              className="text-slate-300 mx-auto"
              size={34}
            />

            <p className="font-black mt-3">
              No tests found
            </p>
          </div>
        ) : (
          filteredTests.map((test) => (
            <TestCard
              key={test.testName}
              test={test}
              selected={selectedTests.some(
                (item) =>
                  item.testName ===
                  test.testName
              )}
              onSelect={() =>
                toggleTest(test)
              }
            />
          ))
        )}
      </section>
    </>
  );
}