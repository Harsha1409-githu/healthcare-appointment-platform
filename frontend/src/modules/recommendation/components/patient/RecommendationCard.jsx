import { FlaskConical, Pill, ScanLine, Stethoscope } from "lucide-react";

import { SummaryCard } from "@/components/ui";

const ICONS = {
  LAB_TEST: FlaskConical,
  RADIOLOGY: ScanLine,
  MEDICINE: Pill,
  REFERRAL: Stethoscope,
};

const BADGES = {
  LAB_TEST: "Labs",
  RADIOLOGY: "Scan",
  MEDICINE: "Rx",
  REFERRAL: "Referral",
};

const ACTIONS = {
  LAB_TEST: "Book Tests",
  RADIOLOGY: "Book Scan",
  MEDICINE: "View Prescription",
  REFERRAL: "Book Doctor",
};

const ROUTES = {
  LAB_TEST: "/patient/lab-tests",
  RADIOLOGY: "/patient/radiology",
  MEDICINE: "/patient/prescriptions",
  REFERRAL: "/doctors",
};

export default function RecommendationCard({ recommendation }) {
  const service = recommendation.service || "LAB_TEST";

  const route =
    service === "LAB_TEST"
      ? `/patient/lab-tests?recommendationId=${recommendation.id}`
      : ROUTES[service] || "/patient/recommendations";

  return (
    <SummaryCard
      icon={ICONS[service] || FlaskConical}
      title={recommendation.title}
      subtitle={`${recommendation.items?.length || 0} ${
        recommendation.items?.length === 1 ? "Item" : "Items"
      } Recommended`}
      items={recommendation.items || []}
      badge={BADGES[service]}
      status={recommendation.status}
      actionLabel={ACTIONS[service] || "View"}
      to={route}
      state={{
        bookingSource: "recommendation",
        recommendation,
      }}
    />
  );
}