import {
  Building2,
  Clock,
  FlaskConical,
  IndianRupee,
  Navigation,
  Pill,
  Stethoscope,
} from "lucide-react";

import ProviderActions from "./ProviderActions";
import ProviderAvailability from "./ProviderAvailability";
import ProviderBadge from "./ProviderBadge";
import ProviderDistance from "./ProviderDistance";
import ProviderRating from "./ProviderRating";

const icons = {
  DOCTOR: Stethoscope,
  HOSPITAL: Building2,
  LAB: FlaskConical,
  PHARMACY: Pill,
  RADIOLOGY: Building2,
};

export default function ProviderCard({
  provider,
  compact = false,
  showAction = true,
}) {
  const Icon = icons[provider?.type] || Building2;

  const fee = provider?.consultationFee || provider?.meta?.fee;
  const hospitalName = provider?.meta?.hospitalName;
  const reportTime = provider?.meta?.reportTime;

  return (
    <article
      className={`rounded-[1.75rem] border border-slate-100 bg-white shadow-sm ${
        compact ? "min-w-[250px] p-3" : "p-4"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-cyan-50">
          {provider?.image ? (
            <img
              src={provider.image}
              alt={provider.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Icon className="text-cyan-600" size={26} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-base font-black text-slate-950">
                {provider?.name}
              </h3>

              <p className="mt-0.5 truncate text-xs font-bold text-slate-500">
                {provider?.speciality ||
                  provider?.subtitle ||
                  provider?.category ||
                  provider?.type}
              </p>
            </div>

            <ProviderBadge
              verified
              openNow={provider?.openNow}
              homeCollection={
                provider?.homeCollection ||
                provider?.meta?.homeCollection
              }
            />
          </div>

          {(provider?.area || provider?.city || provider?.address) && (
            <p className="mt-1 truncate text-xs font-semibold text-slate-500">
              {provider.area || provider.address || provider.city}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <ProviderRating
          rating={provider?.rating}
          reviewCount={provider?.reviewCount}
        />

        <ProviderDistance
          distance={provider?.distance}
          eta={provider?.eta}
        />

        <ProviderAvailability
          availability={provider?.availability}
          openNow={provider?.openNow}
          homeCollection={
            provider?.homeCollection ||
            provider?.meta?.homeCollection
          }
        />
      </div>

      {(hospitalName || reportTime || fee) && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {hospitalName && (
            <MiniInfo
              icon={Building2}
              label="Hospital"
              value={hospitalName}
            />
          )}

          {reportTime && (
            <MiniInfo
              icon={Clock}
              label="Reports"
              value={reportTime}
            />
          )}

          {fee && (
            <MiniInfo
              icon={IndianRupee}
              label="Fee"
              value={`₹${fee}`}
            />
          )}

          {provider?.distance && (
            <MiniInfo
              icon={Navigation}
              label="Distance"
              value={provider.distance}
            />
          )}
        </div>
      )}

      {showAction && <ProviderActions provider={provider} />}
    </article>
  );
}

function MiniInfo({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-3 py-2">
      <div className="flex items-center gap-1 text-[10px] font-black uppercase text-slate-400">
        <Icon size={12} className="text-cyan-600" />
        {label}
      </div>

      <p className="mt-1 truncate text-xs font-black text-slate-800">
        {value}
      </p>
    </div>
  );
}
