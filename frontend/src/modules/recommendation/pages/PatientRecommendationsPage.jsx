import {
  ClipboardList,
  FlaskConical,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react";

import PageHeader from "@/components/PageHeader";
import { EmptyState, SectionCard, SummaryCard } from "@/components/ui";
import { usePatientRecommendations } from "@/modules/recommendation/hooks";

const filters = [
  { label: "All", value: "ALL" },
  { label: "Labs", value: "LAB_TEST" },
  { label: "Scans", value: "RADIOLOGY" },
  { label: "Referrals", value: "SPECIALIST" },
  { label: "Vaccines", value: "VACCINATION" },
];

const config = {
  LAB_TEST: {
    icon: FlaskConical,
    badge: "Labs",
    action: "Book Tests",
    to: "/patient/lab-tests",
  },
  RADIOLOGY: {
    icon: ClipboardList,
    badge: "Scan",
    action: "Book Scan",
    to: "/patient/radiology",
  },
  SPECIALIST: {
    icon: Stethoscope,
    badge: "Referral",
    action: "Book Doctor",
    to: "/doctors",
  },
  VACCINATION: {
    icon: Syringe,
    badge: "Vaccine",
    action: "Book Vaccine",
    to: "/patient/vaccinations",
  },
};

export default function PatientRecommendationsPage() {
 const {
  careSummary,
  loading,
  typeFilter,
  setTypeFilter,
  stats,
} = usePatientRecommendations();

  return (
    <main className="min-h-screen bg-[#f4f8fb] pb-28">
      <PageHeader
        title="Doctor Recommendations"
        subtitle={`${stats.pending} pending action${
          stats.pending === 1 ? "" : "s"
        }`}
      />

      <div className="mx-auto max-w-md px-4">
        <SectionCard compact>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50">
              <ShieldCheck className="text-cyan-600" size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-black text-cyan-700">CARE ACTIONS</p>
              <h1 className="truncate text-lg font-black text-slate-950">
                Doctor advised next steps
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Complete recommended care.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 px-3 py-2 text-center">
              <p className="text-lg font-black text-slate-950">
                {stats.pending}
              </p>
              <p className="text-[10px] font-black text-slate-500">Pending</p>
            </div>
          </div>
        </SectionCard>

        <div className="mt-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setTypeFilter(filter.value)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-black ${
                  typeFilter === filter.value
                    ? "border-cyan-600 bg-cyan-600 text-white"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <section className="mt-3">
          {loading ? (
            <SectionCard>
              <div className="py-8 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-cyan-600 border-t-transparent" />
                <p className="mt-3 text-sm font-bold text-slate-500">
                  Loading recommendations...
                </p>
              </div>
            </SectionCard>
          ) : careSummary.length === 0 ? (
            <EmptyState
              icon={ShieldCheck}
              title="No recommendations"
              description="Recommended tests, scans or referrals will appear here after consultation."
            />
          ) : (
            <div className="space-y-3">
           {careSummary.map((summary) => {
  const meta = config[summary.service] || config.LAB_TEST;

  return (
    <SummaryCard
  key={summary.service}
  icon={meta.icon}
  title={summary.title}
  subtitle={summary.subtitle}
  items={summary.items}
  itemLimit={3}
  status={summary.status}
  badge={meta.badge}
  actionLabel={summary.action}
  to={summary.route}
  state={{
    bookingSource: "recommendation",
    recommendation: summary,
  }}
/>
  );
})}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}