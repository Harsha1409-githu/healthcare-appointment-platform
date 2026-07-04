import {
  IndianRupee,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProviderBottomBar({ provider }) {
  const fee = provider?.meta?.fee || provider?.consultationFee || 800;
  const slots = provider?.slots || [];
  const firstSlot = slots[0];

  const actionLabel =
    provider?.actionLabel ||
    (provider?.type === "DOCTOR" ? "Book Appointment" : "Continue");

  const consultType = provider?.consultType || "IN_PERSON";

const actionRoute =
  provider?.type === "DOCTOR" && firstSlot
    ? `/book/${provider.id}/${firstSlot.id}?type=${consultType}`
    : provider?.route || "/home";

  const openMaps = () => {
    const query = encodeURIComponent(
      `${provider?.name || ""} ${provider?.area || provider?.city || ""}`
    );

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank"
    );
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4">
      <div className="mx-auto max-w-md rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_12px_35px_rgba(15,23,42,0.18)]">
        <div className="flex items-center gap-3">
          <div className="min-w-[72px]">
            <p className="text-[10px] font-bold text-slate-500">
              Fee
            </p>

            <div className="mt-0.5 flex items-center text-lg font-black text-slate-950">
              <IndianRupee size={15} />
              {fee}
            </div>
          </div>

          <div className="flex gap-2">
            <a
              href={provider?.mobile ? `tel:${provider.mobile}` : "#"}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
            >
              <Phone size={18} />
            </a>

            <button
              type="button"
              onClick={openMaps}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700"
            >
              <Navigation size={18} />
            </button>
          </div>

          {firstSlot || provider?.type !== "DOCTOR" ? (
            <Link
              to={actionRoute}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-4 text-sm font-black text-white active:scale-95"
            >
              <MessageCircle size={17} />
              {actionLabel}
            </Link>
          ) : (
            <button
              disabled
              className="flex h-12 flex-1 items-center justify-center rounded-2xl bg-slate-300 px-4 text-sm font-black text-white"
            >
              No Slots
            </button>
          )}
        </div>
      </div>
    </div>
  );
}