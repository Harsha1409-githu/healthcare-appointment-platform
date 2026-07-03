import {
  Check,
  MapPin,
  UserRound,
  X,
} from "lucide-react";

const cities = ["Chennai", "Bangalore", "Hyderabad", "Mumbai", "Delhi", "Pune"];

export function ProfilePicker({
  profiles,
  activeProfile,
  onSelect,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end bg-black/40">
      <div className="w-full rounded-t-[2rem] bg-white p-4 pb-6">
        <div className="mx-auto max-w-md">
          <PickerHeader title="Switch Profile" onClose={onClose} />

          <div className="mt-4 space-y-2">
            {profiles.map((profile) => {
              const active = activeProfile?.id === profile.id;

              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => onSelect(profile)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${
                    active
                      ? "border-cyan-200 bg-cyan-50"
                      : "border-slate-100 bg-slate-50"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={profile.fullName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound className="text-cyan-600" size={24} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-black text-slate-950">
                      {profile.fullName}
                    </h3>

                    <p className="text-xs text-slate-500">
                      {profile.relation || "SELF"}
                    </p>
                  </div>

                  {active && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-600">
                      <Check className="text-white" size={16} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocationPicker({
  city,
  onSelect,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end bg-black/40">
      <div className="w-full rounded-t-[2rem] bg-white p-4 pb-6">
        <div className="mx-auto max-w-md">
          <PickerHeader title="Choose Location" onClose={onClose} />

          <div className="mt-4 space-y-2">
            {cities.map((item) => {
              const active = city === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelect(item)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${
                    active
                      ? "border-cyan-200 bg-cyan-50"
                      : "border-slate-100 bg-slate-50"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-100 bg-white">
                    <MapPin className="text-cyan-600" size={20} />
                  </div>

                  <h3 className="flex-1 font-black text-slate-950">
                    {item}
                  </h3>

                  {active && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-600">
                      <Check className="text-white" size={16} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function PickerHeader({ title, onClose }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-black text-slate-950">{title}</h2>

      <button
        type="button"
        onClick={onClose}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100"
      >
        <X size={18} />
      </button>
    </div>
  );
}
