import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const defaultActions = {
  DOCTOR: "Book Appointment",
  HOSPITAL: "View Hospital",
  LAB: "Book Tests",
  PHARMACY: "Order Medicines",
  RADIOLOGY: "Book Scan",
};

const defaultRoutes = {
  DOCTOR: "/doctors",
  HOSPITAL: "/hospitals",
  LAB: "/patient/lab-tests",
  PHARMACY: "/patient/pharmacy",
  RADIOLOGY: "/patient/radiology",
};

export default function ProviderActions({ provider }) {
  const label =
    provider?.actionLabel ||
    defaultActions[provider?.type] ||
    "View";

  const route =
    provider?.route ||
    defaultRoutes[provider?.type] ||
    "/home";

  return (
    <Link
      to={route}
      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95"
    >
      {label}
      <ChevronRight size={16} />
    </Link>
  );
}
