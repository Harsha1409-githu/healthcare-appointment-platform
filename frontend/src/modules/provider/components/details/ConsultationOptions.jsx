import {
  ChevronRight,
  House,
  MonitorSmartphone,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";

const options = [
  {
    icon: Stethoscope,
    title: "In Clinic Consultation",
    fee: 800,
    color: "bg-cyan-50 text-cyan-700",
    route: "/book",
  },
  {
    icon: MonitorSmartphone,
    title: "Video Consultation",
    fee: 500,
    color: "bg-violet-50 text-violet-700",
    route: "/video-consult",
  },
  {
    icon: House,
    title: "Home Visit",
    fee: 1200,
    color: "bg-emerald-50 text-emerald-700",
    route: "/home-visit",
  },
];

export default function ConsultationOptions() {
  return (
    <section className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-sm">

      <h2 className="text-xl font-black">
        Consultation Options
      </h2>

      <div className="mt-5 space-y-3">

        {options.map((item) => {

          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              to={item.route}
              className="flex items-center justify-between rounded-3xl border border-slate-100 p-4 hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">

                <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${item.color}`}>
                  <Icon size={28}/>
                </div>

                <div>

                  <h3 className="font-black">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    ₹{item.fee}
                  </p>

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