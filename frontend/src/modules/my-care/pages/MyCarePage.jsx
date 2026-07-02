import {
  CalendarCheck,
  ChevronRight,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import { useMyCare } from "@/modules/my-care/hooks";
import {
  ActivityItem,
  ActionCard,
  ProgressCard,
  SectionCard,
  Timeline,
} from "@/components/ui";

export default function MyCarePage() {
  const { patient, loading, carePlan } = useMyCare();

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4f8fb] pb-28">
        <PageHeader title="My Care" subtitle="Your health actions" />
        <div className="mx-auto max-w-md px-4">
          <SectionCard>
            <div className="py-8 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-cyan-600 border-t-transparent" />
              <p className="mt-3 text-sm font-bold text-slate-500">
                Loading your care plan...
              </p>
            </div>
          </SectionCard>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f8fb] pb-32">
      <PageHeader title="My Care" subtitle="What you need to do next" />

      <div className="mx-auto max-w-md space-y-3 px-4">
        <ProgressCard
          label="Today's Care"
          title={`Hello ${patient?.fullName?.split(" ")?.[0] || "Patient"} 👋`}
          subtitle={`${carePlan.totalActions} care action${
            carePlan.totalActions === 1 ? "" : "s"
          } pending`}
          value={carePlan.careProgress}
          icon={HeartPulse}
        />

        <NextActionCard action={carePlan.heroAction} />

       <SectionCard>
  <SectionTitle
    icon={Sparkles}
    title="Today's Timeline"
    count={carePlan.todaysTasks.length}
    to="/patient/my-care"
  />

  {carePlan.todaysTasks.length === 0 ? (
    <EmptyMini text="No pending tasks today." />
  ) : (
    <Timeline>
      {carePlan.todaysTasks.slice(0, 3).map((task, index) => (
        <ActivityItem
          key={`${task.type}-${index}`}
          icon={getTaskIcon(task.type)}
          title={task.title}
          subtitle={task.subtitle}
          time={getTaskTime(task)}
          status={task.type === "MEDICINE" ? "PENDING" : "RECOMMENDED"}
          to={task.to}
          active={index === 0}
        />
      ))}
    </Timeline>
  )}
</SectionCard>

        <SectionCard>
          <SectionTitle
            icon={ShieldCheck}
            title="Doctor Recommendations"
            count={carePlan.pendingRecommendations.length}
            to="/patient/recommendations"
          />

          {carePlan.pendingRecommendations.length === 0 ? (
            <EmptyMini text="No pending doctor recommendations." />
          ) : (
            <div className="space-y-2">
              {carePlan.pendingRecommendations.slice(0, 2).map((item) => (
                <CompactRecommendation key={item.id} recommendation={item} />
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard>
  <SectionTitle
    icon={Sparkles}
    title="Quick Actions"
    count={3}
  />

  <div className="space-y-2">
    <ActionCard
      icon={FlaskConical}
      title="Book Lab Tests"
      subtitle="Doctor recommended investigations"
      badge="Labs"
      to="/patient/lab-tests"
    />

    <ActionCard
      icon={Pill}
      title="My Prescriptions"
      subtitle="Current medicines and dosage"
      badge="Rx"
      to="/patient/prescriptions"
    />

    <ActionCard
      icon={CalendarCheck}
      title="Appointments"
      subtitle="Upcoming consultations"
      badge="Visits"
      to="/patient/appointments"
    />
  </div>
</SectionCard>
      </div>
    </main>
  );
}

function NextActionCard({ action }) {
  return (
    <Link
      to={action?.to || "/home"}
      className="block rounded-[2rem] border border-cyan-100 bg-white p-4 shadow-sm active:scale-[0.99]"
    >
      <p className="text-xs font-black uppercase text-cyan-700">Next Action</p>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50">
          <Sparkles className="text-cyan-600" size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-black text-slate-950">
            {action?.title || "You're all caught up"}
          </h2>
          <p className="truncate text-sm font-semibold text-slate-500">
            {action?.subtitle || "No pending care actions right now."}
          </p>
        </div>

        <ChevronRight className="shrink-0 text-slate-400" size={20} />
      </div>
    </Link>
  );
}

function SectionTitle({ icon: Icon, title, count, to }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50">
          <Icon className="text-cyan-600" size={20} />
        </div>

        <div>
          <h2 className="text-base font-black text-slate-950">{title}</h2>
          <p className="text-xs font-semibold text-slate-500">
            {count} item{count === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <Link
        to={to}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-500"
      >
        <ChevronRight size={18} />
      </Link>
    </div>
  );
}



function CompactRecommendation({ recommendation }) {
  const items = recommendation.items || [];
  const names = items.map((item) => item.name);
  const preview =
    names.length > 3
      ? `${names.slice(0, 3).join(", ")} +${names.length - 3} more`
      : names.join(", ");

  return (
    <Link
      to="/patient/recommendations"
      className="flex items-center gap-3 rounded-3xl border border-slate-100 bg-slate-50 p-3 active:scale-95"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white">
        <FlaskConical className="text-cyan-600" size={18} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-black text-slate-950">
          {recommendation.title || "Doctor Recommended Tests"}
        </p>
        <p className="truncate text-xs font-semibold text-slate-500">
          {items.length} item{items.length === 1 ? "" : "s"} recommended
        </p>
        {preview && (
          <p className="mt-1 truncate text-[11px] font-bold text-cyan-700">
            {preview}
          </p>
        )}
      </div>

      <ChevronRight className="shrink-0 text-slate-400" size={18} />
    </Link>
  );
}



function EmptyMini({ text }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm font-semibold text-slate-500">
      {text}
    </div>
  );
}

function getTaskIcon(type) {
  if (type === "MEDICINE") return Pill;
  if (type === "LAB_TEST") return FlaskConical;
  if (type === "LAB_ORDER") return FlaskConical;
  if (type === "APPOINTMENT") return CalendarCheck;
  return ShieldCheck;
}

function getTaskTime(task) {
  if (task.type === "MEDICINE") {
    const parts = task.subtitle?.split("•") || [];
    return parts[1]?.trim() || "Today";
  }

  if (task.type === "APPOINTMENT") {
    return "Appointment";
  }

  return "Today";
}


