import {
  BadgeCheck,
  Clock3,
  Home,
} from "lucide-react";

export default function ProviderBadge({
  verified,
  openNow,
  homeCollection,
}) {
  if (verified) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-[10px] font-black text-blue-700">
        <BadgeCheck size={11}/>
        Verified
      </span>
    );
  }

  if (homeCollection) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-black text-emerald-700">
        <Home size={11}/>
        Home Collection
      </span>
    );
  }

  if (openNow) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10px] font-black text-green-700">
        <Clock3 size={11}/>
        Open Now
      </span>
    );
  }

  return null;
}
