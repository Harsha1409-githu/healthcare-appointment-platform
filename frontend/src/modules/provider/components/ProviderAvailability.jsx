import { Clock, ShieldCheck } from "lucide-react";

export default function ProviderAvailability({
  availability,
  openNow,
  homeCollection,
}) {
  const label =
    availability ||
    (homeCollection ? "Home Collection" : openNow ? "Open Now" : null);

  if (!label) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black text-emerald-700">
      {homeCollection ? <ShieldCheck size={11} /> : <Clock size={11} />}
      {label}
    </span>
  );
}
