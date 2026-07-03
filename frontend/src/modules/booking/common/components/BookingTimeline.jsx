import { CheckCircle2, FileCheck2, Truck } from "lucide-react";
import { Timeline, ActivityItem } from "@/components/ui";

export default function BookingTimeline({ status }) {
  const steps = [
    {
      label: "Order Placed",
      subtitle: "Booking confirmed",
      icon: CheckCircle2,
      done: true,
    },
    {
      label: "Collection Scheduled",
      subtitle: "Partner will collect sample",
      icon: Truck,
      done: status !== "CANCELLED",
    },
    {
      label: "Report Ready",
      subtitle: "Report will be available online",
      icon: FileCheck2,
      done: status === "COMPLETED",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-3">
      <p className="mb-3 text-xs font-black text-slate-950">
        Order Timeline
      </p>

      <Timeline>
        {steps.map((step, index) => (
          <ActivityItem
            key={step.label}
            icon={step.icon}
            title={step.label}
            subtitle={step.subtitle}
            status={step.done ? "COMPLETED" : "PENDING"}
            active={step.done}
          />
        ))}
      </Timeline>
    </div>
  );
}
