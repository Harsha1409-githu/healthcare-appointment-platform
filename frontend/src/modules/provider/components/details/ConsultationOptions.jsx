import {
  ChevronRight,
  House,
  MonitorSmartphone,
  Stethoscope,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function ConsultationOptions({ provider }) {
  const location = useLocation();

  const options = [
    {
      icon: Stethoscope,
      title: "In Clinic",
      fee: provider?.meta?.fee || 800,
      type: "IN_PERSON",
      color: "bg-cyan-50 text-cyan-700",
    },
    {
      icon: MonitorSmartphone,
      title: "Video Consult",
      fee: Math.max((provider?.meta?.fee || 800) - 100, 0),
      type: "VIDEO",
      color: "bg-violet-50 text-violet-700",
    },
    {
      icon: House,
      title: "Home Visit",
      fee: (provider?.meta?.fee || 800) + 400,
      type: "HOME",
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <section className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-black text-slate-900">
        Consultation Options
      </h2>

      <div className="mt-5 space-y-3">
        {options.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.type}
              to={`${location.pathname}?type=${item.type}`}
              className="flex items-center justify-between rounded-3xl border border-slate-100 p-4 hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon size={26} />
                </div>

                <div>
                  <h3 className="font-black">{item.title}</h3>
                  <p className="text-sm text-slate-500">₹{item.fee}</p>
                </div>
              </div>

              <ChevronRight />
            </Link>
          );
        })}
      </div>
    </section>
  );
}