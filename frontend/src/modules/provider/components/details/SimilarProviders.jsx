import {
  BadgeCheck,
  ChevronRight,
  HeartPulse,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const doctors = [
  {
    id: "similar-1",
    name: "Dr Arjun Mehta",
    speciality: "Cardiologist",
    rating: 4.7,
    distance: "1.1 km",
    fee: 700,
  },
  {
    id: "similar-2",
    name: "Dr Priya Nair",
    speciality: "Heart Specialist",
    rating: 4.9,
    distance: "1.8 km",
    fee: 900,
  },
];

export default function SimilarProviders() {
  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            Similar Doctors
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Other trusted specialists nearby
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
        {doctors.map((doctor) => (
          <Link
            key={doctor.id}
            to={`/provider/doctor/${doctor.id}`}
            className="min-w-[210px] rounded-3xl border border-slate-100 bg-slate-50 p-4 active:scale-95"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50">
              <HeartPulse size={26} className="text-cyan-600" />
            </div>

            <div className="mt-4 flex items-center gap-1">
              <h3 className="truncate font-black text-slate-950">
                {doctor.name}
              </h3>

              <BadgeCheck size={15} className="shrink-0 text-emerald-500" />
            </div>

            <p className="mt-1 text-xs font-bold text-cyan-700">
              {doctor.speciality}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-black text-amber-700">
                <Star size={11} />
                {doctor.rating}
              </span>

              <span className="text-[10px] font-black text-slate-500">
                {doctor.distance}
              </span>
            </div>

            <p className="mt-3 text-sm font-black text-slate-950">
              ₹{doctor.fee}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}