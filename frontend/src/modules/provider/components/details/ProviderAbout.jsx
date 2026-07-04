import {
  Award,
  BriefcaseBusiness,
  ChevronRight,
  Globe2,
  GraduationCap,
  IdCard,
  Users,
} from "lucide-react";

export default function ProviderAbout({ provider }) {
  return (
    <section className="rounded-[28px] bg-white border border-slate-100 shadow-sm overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            About Doctor
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Professional Profile
          </p>
        </div>

        <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Bio */}
      <div className="px-5 mt-5">
        <p className="text-[15px] leading-7 text-slate-600">
          {provider?.about ??
            "Dr Ravi Kumar is a Senior Cardiologist with over 12 years of experience in diagnosing and treating complex cardiovascular diseases. He believes in patient-first care with modern evidence-based treatment."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 px-5 mt-6">

        <InfoCard
          icon={<GraduationCap size={24} />}
          title="Education"
          value="MBBS, MD"
        />

        <InfoCard
          icon={<BriefcaseBusiness size={24} />}
          title="Experience"
          value={`${provider?.meta?.experience || 12}+ Years`}
        />

        <InfoCard
          icon={<Users size={24} />}
          title="Consultations"
          value="2000+"
        />

        <InfoCard
          icon={<Globe2 size={24} />}
          title="Languages"
          value="English, Tamil"
        />

        <InfoCard
          icon={<Award size={24} />}
          title="Awards"
          value="12"
        />

        <InfoCard
          icon={<IdCard size={24} />}
          title="Registration"
          value="TNMC-45678"
        />

      </div>

      {/* Read More */}
      <div className="p-5">
        <button className="w-full rounded-2xl border border-cyan-100 bg-cyan-50 py-3 font-bold text-cyan-700 hover:bg-cyan-100 transition">
          Read Full Profile
        </button>
      </div>

    </section>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">

      <div className="text-cyan-600">
        {icon}
      </div>

      <p className="text-xs font-semibold text-slate-500 mt-3">
        {title}
      </p>

      <h3 className="text-sm font-black text-slate-900 mt-1">
        {value}
      </h3>

    </div>
  );
}