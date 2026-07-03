import {
  ChevronDown,
  MapPin,
  UserRound,
} from "lucide-react";

export default function LabBookingTopBar({
  city,
  activeProfile,
  patient,
  onLocationClick,
  onProfileClick,
}) {
  return (
    <div className="sticky top-0 z-30 bg-[#f4f8fb]/95 backdrop-blur-xl">
      <div className="mx-auto mb-3 mt-1 max-w-md px-4 pt-2">
        <div className="flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={onLocationClick}
            className="flex items-center gap-1 font-bold text-slate-900"
          >
            <MapPin size={15} className="text-cyan-600" />
            <span className="max-w-[90px] truncate">{city}</span>
            <ChevronDown size={13} className="text-slate-400" />
          </button>

          <button
            type="button"
            onClick={onProfileClick}
            className="flex items-center gap-1 font-bold text-slate-900"
          >
            {activeProfile?.profileImage ? (
              <img
                src={activeProfile.profileImage}
                alt={activeProfile.fullName}
                className="h-5 w-5 rounded-full object-cover"
              />
            ) : (
              <UserRound size={15} className="text-cyan-600" />
            )}

            <span className="max-w-[120px] truncate">
              {activeProfile?.fullName || patient?.fullName || "Patient"}
            </span>

            <ChevronDown size={13} className="text-slate-400" />
          </button>
        </div>

        <div className="mt-2 border-b border-slate-200" />
      </div>
    </div>
  );
}
