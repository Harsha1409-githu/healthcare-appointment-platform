import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  Heart,
  MapPin,
  Share2,
  Star,
  Stethoscope,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProviderHero({ provider }) {
  const navigate = useNavigate();
  const [showDoctorInfo, setShowDoctorInfo] = useState(false);
const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
  const onScroll = () => {
    const y = window.scrollY;

    setScrollY(y);
    setShowDoctorInfo(y > 90);
  };

  onScroll();

  window.addEventListener("scroll", onScroll, {
    passive: true,
  });

  return () => window.removeEventListener("scroll", onScroll);
}, []);

  const initials =
    provider?.name
      ?.replace("Dr", "")
      ?.trim()
      ?.split(" ")
      ?.map((part) => part[0])
      ?.join("")
      ?.slice(0, 2)
      ?.toUpperCase() || "DR";

  const photo = provider?.image;

  const progress = Math.min(scrollY / 120, 1);

const heroScale = 1 - progress * 0.12;
const heroTranslate = progress * -24;
const heroOpacity = 1 - progress * 0.25;

  return (
    <>
  <header
  className={`fixed left-0 right-0 top-0 z-[999]
    transition-all duration-300 ease-in-out
    ${
      showDoctorInfo
        ? "bg-white py-2 shadow-md border-b border-slate-200"
        : "bg-[#eaf8ff] py-4 border-b border-transparent"
    }`}
>
        <div className="mx-auto flex max-w-md items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl active:scale-95"
          >
            <ArrowLeft size={26} className="text-slate-900" />
          </button>

          <div
            className={`flex min-w-0 flex-1 items-center gap-3 transition-all duration-200 ${
              showDoctorInfo ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-sm font-black text-cyan-700 shadow-sm">
              {photo ? (
                <img
                  src={photo}
                  alt={provider?.name}
                  className="h-full w-full object-cover"
                />
              ) : initials !== "DR" ? (
                initials
              ) : (
                <Stethoscope size={22} />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <p className="truncate text-sm font-black text-slate-950">
                  {provider?.name}
                </p>
                <BadgeCheck size={14} className="shrink-0 text-emerald-500" />
              </div>

              <p className="truncate text-xs font-black text-cyan-700">
                {provider?.speciality || "Specialist"}
              </p>
            </div>
          </div>

          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
            <Heart size={25} className="text-slate-900" />
          </button>

          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
            <Share2 size={25} className="text-slate-900" />
          </button>
        </div>
      </header>

  <section
  className="overflow-hidden rounded-[28px] bg-white shadow transition-all duration-300"
  style={{
    transform: `translateY(${heroTranslate}px) scale(${heroScale})`,
    opacity: heroOpacity,
  }}
>
        <div className="relative bg-[#eaf8ff] px-4 pb-6 pt-20">
          <div className="flex items-center gap-5">
            <div
  className="flex shrink-0 items-center justify-center overflow-hidden rounded-[1.6rem] border-[5px] border-white bg-white text-3xl font-black text-cyan-700 shadow-sm transition-all duration-300"
  style={{
    width: `${150 - progress * 52}px`,
height: `${150 - progress * 52}px`,
    borderRadius: `${26 - progress * 8}px`,
  }}
>
              {photo ? (
               <img
  src={photo}
  alt={provider?.name}
  className="h-full w-full object-cover transition-all duration-300"
  style={{
    transform: `scale(${1 - progress * 0.08})`,
  }}
/>
              ) : initials !== "DR" ? (
                initials
              ) : (
                <Stethoscope size={48} />
              )}
            </div>

            <div
  className="min-w-0 flex-1 transition-all duration-300"
  style={{
    transform: `translateY(${-progress * 12}px)`,
  }}
>
              <h1
  className="font-black leading-tight text-slate-950 transition-all duration-300"
  style={{
    fontSize: `${28 - progress * 6}px`,
  }}
>
                {provider?.name}
              </h1>

              <p
  className="mt-2 font-semibold text-cyan-700 font-bold transition-all duration-300"
  style={{
    fontSize: `${19 - progress * 2}px`,
  }}
>
                {provider?.speciality || "Specialist"}
              </p>

              <p className="mt-2 text-base font-medium text-slate-800">
                {provider?.meta?.qualification ||
                  provider?.subtitle ||
                  "MBBS, MD"}
              </p>

              <p className="mt-2 text-base font-black text-slate-700">
                {provider?.meta?.experience || 0} Years experience
              </p>
            </div>
          </div>
        </div>

 <div className="border-t border-slate-100 bg-white px-5 py-4">
  <div className="flex items-center justify-between">

    {/* Rating */}
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50">
        <Star
          size={18}
          fill="#F59E0B"
          className="text-amber-500"
        />
      </div>

      <div>
        <p className="text-base font-black text-slate-900">
          {provider?.rating || "4.8"}
        </p>

        <p className="text-[11px] text-slate-500">
          Rating
        </p>
      </div>
    </div>

    <div className="h-10 w-px bg-slate-200" />

    {/* Location */}
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-50">
        <MapPin
          size={18}
          className="text-cyan-600"
        />
      </div>

      <div>
        <p className="text-base font-black text-slate-900">
          {provider?.area || "Anna Nagar"}
        </p>

        <p className="text-[11px] text-slate-500">
          {provider?.city || "Chennai"}
        </p>
      </div>
    </div>

    <div className="h-10 w-px bg-slate-200" />

    {/* Fee */}
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
        <span className="text-base font-black text-emerald-600">
          ₹
        </span>
      </div>

      <div>
        <p className="text-base font-black text-slate-900">
          {provider?.meta?.fee || 800}
        </p>

        <p className="text-[11px] text-slate-500">
          Consultation
        </p>
      </div>
    </div>

  </div>
</div>
      </section>
    </>
  );
}