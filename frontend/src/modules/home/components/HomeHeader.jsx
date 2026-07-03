import {
  Bell,
  ChevronDown,
  MapPin,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  LocationBottomSheet,
  useLocation,
} from "@/modules/location";
import { useState } from "react";

export default function HomeHeader() {
  const trydocLocation = useLocation();
  const [showLocationSheet, setShowLocationSheet] = useState(false);

  const patient =
    JSON.parse(localStorage.getItem("patientUser") || "null") ||
    JSON.parse(localStorage.getItem("user") || "null");

  const selectedProfile = JSON.parse(
    localStorage.getItem("selectedProfile") || "null"
  );

  const displayName =
    selectedProfile?.fullName ||
    patient?.fullName ||
    "Patient";

  const profileImage =
    selectedProfile?.profileImage ||
    patient?.profileImage;

  const locationLabel = trydocLocation.area
    ? `${trydocLocation.area}, ${trydocLocation.city}`
    : trydocLocation.city || "Choose location";

  const greeting = getGreeting();

  return (
    <section className="bg-[#f4fbff] px-4 pt-4">
      <div className="mx-auto max-w-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setShowLocationSheet(true)}
              className="flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-2 text-left shadow-sm"
            >
              <MapPin size={15} className="shrink-0 text-cyan-600" />

              <span className="truncate text-xs font-black text-slate-700">
                {locationLabel}
              </span>

              <ChevronDown size={14} className="shrink-0 text-slate-400" />
            </button>

            <p className="mt-4 text-sm font-black text-cyan-700">
              {greeting}  
            </p>

            <h1 className="mt-1 truncate text-2xl font-black text-slate-950">
              {displayName.split(" ")[0]} 👋
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/notifications"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-sm"
            >
              <Bell size={20} className="text-slate-700" />
            </Link>

            <Link
              to="/account"
              className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={21} className="text-cyan-600" />
              )}
            </Link>
          </div>
        </div>
      </div>

      <LocationBottomSheet
        open={showLocationSheet}
        city={trydocLocation.city}
        loading={trydocLocation.loading}
        onClose={() => setShowLocationSheet(false)}
        onDetect={() => {
          trydocLocation.detectLocation();
          setShowLocationSheet(false);
        }}
        onSelectCity={(city) => {
          trydocLocation.setCity(city);
        }}
      />
    </section>
  );
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}
