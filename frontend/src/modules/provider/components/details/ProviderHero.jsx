import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CalendarCheck,
  FlaskConical,
  Heart,
  MapPin,
  MessageCircle,
  Pill,
  Share2,
  Star,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const icons = {
  DOCTOR: Stethoscope,
  HOSPITAL: Building2,
  LAB: FlaskConical,
  PHARMACY: Pill,
  RADIOLOGY: Building2,
};

export default function ProviderHero({ provider }) {
  const navigate = useNavigate();
  const Icon = icons[provider?.type] || Building2;

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm">
      <div className="relative h-[190px] rounded-b-[2rem] bg-gradient-to-br from-cyan-400 via-cyan-500 to-sky-700">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm active:scale-95"
        >
          <ArrowLeft size={22} className="text-slate-900" />
        </button>

        <div className="absolute right-5 top-5 flex gap-3">
          <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <Heart size={21} className="text-slate-900" />
          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <Share2 size={21} className="text-slate-900" />
          </button>
        </div>
      </div>

<div className="relative px-5 pb-5">
  <div className="relative -mt-24 flex items-end gap-5">
    <div className="h-40 w-40 shrink-0 overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-xl">
      {provider?.image ? (
        <img
          src={provider.image}
          alt={provider.name}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-cyan-50">
          <Icon className="text-cyan-600" size={64} />
        </div>
      )}
    </div>

    <div className="flex-1 pb-4">
      <div className="flex items-center gap-2">
        <h1 className="text-[34px] font-black leading-none text-slate-950">
          {provider?.name}
        </h1>

        <BadgeCheck
          size={22}
          className="text-emerald-500 shrink-0"
        />
      </div>

      <p className="mt-2 text-xl font-black text-cyan-700">
        {provider?.speciality}
      </p>

      <p className="mt-1 text-base font-semibold text-slate-500">
        {provider?.meta?.hospitalName}
      </p>
    </div>
  </div>

  <div className="mt-6 grid grid-cols-4 gap-3"></div>

        <div className="mt-5 grid grid-cols-4 gap-2">
          <Stat icon={Star} value={provider?.rating || "4.8"} label="Rating" color="amber" />
          <Stat icon={MapPin} value={provider?.distance || "850 m"} label="Away" color="cyan" />
          <Stat icon={CalendarCheck} value="Available" label="Today" color="emerald" />
          <Stat icon={MessageCircle} value="120+" label="Reviews" color="violet" />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon: Icon, value, label, color }) {
  const styles = {
    amber: "bg-amber-50 text-amber-700",
    cyan: "bg-cyan-50 text-cyan-700",
    emerald: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
  };

  return (
    <div className={`rounded-2xl px-2 py-3 text-center ${styles[color]}`}>
      <div className="flex items-center justify-center gap-1 text-sm font-black">
        <Icon size={14} />
        {value}
      </div>

      <p className="mt-1 text-[10px] font-black opacity-80">{label}</p>
    </div>
  );
}