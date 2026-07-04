import { MapPin } from "lucide-react";

export default function ProviderDistance({ distance, eta }) {
  if (!distance && !eta) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-black text-cyan-700">
      <MapPin size={11} />
      {distance || "Nearby"}
      {eta ? ` • ${eta}` : ""}
    </span>
  );
}
