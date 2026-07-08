import {
  CalendarDays,
  ChevronRight,
  Hospital,
  Video,
  MapPin,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProviderAvailability({ provider }) {
  const navigate = useNavigate();

  const [consultType, setConsultType] = useState(
    provider?.consultType || "IN_PERSON"
  );

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState(null);

  /*
  ==========================================================
  REAL SLOT DATA FROM BACKEND
  ==========================================================
  */

  const slots = useMemo(() => {
  return (provider?.slots || []).filter(
    (s) =>
      s.slotType === consultType ||
      s.slotType === "BOTH"
  );
}, [provider, consultType]);

  /*
  ==========================================================
  GROUP BY DATE
  ==========================================================
  */

  const availability = useMemo(() => {
    
    const grouped = {};

    slots.forEach((slot) => {
      const key = slot.date;

      if (!grouped[key]) {
        grouped[key] = {
          date: key,
          slots: 0,
          timings: [],
        };
      }

      grouped[key].slots++;

   grouped[key].timings.push({
  id: slot.id,
  time: slot.startTime,
  endTime: slot.endTime,
  fee: slot.consultationFee || provider?.meta?.fee || 0,
  slot,
});
    });

    return Object.values(grouped).sort(
      (a, b) =>
        new Date(a.date) -
        new Date(b.date)
    );
  }, [slots]);

availability.forEach((d) => {
  console.log(
    d.date,
    d.timings.map((t) => t.time)
  );
});

  const currentDay =
    availability[selectedDay] || null;

  const consultationFee =
    provider?.meta?.fee || 0;

  const doctorLocation =
    provider?.area ||
    provider?.meta?.hospitalName ||
    "Clinic";

  const formatDay = (date, index) => {
    if (index === 0) return "Today";

    if (index === 1) return "Tomorrow";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
      }
    );
  };

  console.log("Selected Day:", selectedDay);
console.log("Current Day:", currentDay);

return (
  <section className="overflow-hidden rounded-[28px] bg-white shadow-sm">

    {/* Header */}

    <div className="border-b border-slate-100 p-5">

      <h2 className="text-2xl font-black text-slate-900">
        Book Appointment
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Choose consultation type
      </p>

      <div className="mt-5 rounded-2xl bg-slate-100 p-1">

        <div className="grid grid-cols-2">

          <button
            onClick={() => {
              setConsultType("IN_PERSON");
              setSelectedDay(0);
              setSelectedTime(null);
            }}
            className={`rounded-xl py-3 text-sm font-black transition ${
              consultType === "IN_PERSON"
                ? "bg-white text-cyan-700 shadow"
                : "text-slate-500"
            }`}
          >
            <Hospital
              size={17}
              className="mr-2 inline"
            />
            Clinic Visit
          </button>

          <button
            onClick={() => {
              setConsultType("VIDEO");
              setSelectedDay(0);
              setSelectedTime(null);
            }}
            className={`rounded-xl py-3 text-sm font-black transition ${
              consultType === "VIDEO"
                ? "bg-white text-cyan-700 shadow"
                : "text-slate-500"
            }`}
          >
            <Video
              size={17}
              className="mr-2 inline"
            />
            Video Consult
          </button>

        </div>

      </div>

    </div>

    <div className="p-5">

      {/* Clinic */}

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">

        <div className="flex items-start justify-between">

          <div>

            <h3 className="text-xl font-black text-slate-900">
              {provider?.meta?.hospitalName || "Clinic"}
            </h3>

            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

              <MapPin size={15} />

              {doctorLocation}

            </div>

          </div>

          <div className="text-right">

            <p className="text-3xl font-black text-cyan-700">
              ₹{consultationFee}
            </p>

            <p className="text-xs text-slate-500">
              Consultation
            </p>

          </div>

        </div>

      </div>

      {/* Days */}

      <div className="mt-7 flex overflow-x-auto border-b border-slate-200">

        {availability.map((day, index) => (

          <button
            key={day.date}
           onClick={() => {
  setSelectedDay(index);
  setSelectedTime(null);
}}
            className={`min-w-[90px] flex-1 pb-3 transition ${
              selectedDay === index
                ? "border-b-[3px] border-cyan-600"
                : ""
            }`}
          >

            <p className="text-base font-black text-slate-900">
              {formatDay(day.date, index)}
            </p>

            <p
              className={`mt-1 text-xs font-bold ${
                day.slots > 0
                  ? "text-emerald-600"
                  : "text-slate-400"
              }`}
            >
              {day.slots} Slots
            </p>

          </button>

        ))}

      </div>

       

         {/* Time Slots */}

      {currentDay ? (
   <div className="mt-6 grid grid-cols-4 gap-3">
  {(currentDay?.timings || []).map((item) => (
    <button
      key={item.id}
      onClick={() => setSelectedTime(item)}
      className={`rounded-2xl py-4 text-sm font-black transition ${
        selectedTime?.id === item.id
          ? "bg-cyan-600 text-white"
          : "border border-cyan-200 bg-white text-cyan-700"
      }`}
    >
      {item.time}
    </button>
  ))}
</div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">

          <CalendarDays
            className="mx-auto text-slate-400"
            size={34}
          />

          <p className="mt-3 font-black text-slate-700">
            No slots available
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Try another consultation type or date.
          </p>

        </div>
      )}

      {/* View All Slots */}

      <button
        onClick={() =>
          navigate(`/provider/doctor/${provider.id}/slots`, {
            state: {
              provider,
              consultType,
              slots,
            },
          })
        }
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-100 bg-cyan-50 py-4 text-lg font-black text-cyan-700"
      >
        <CalendarDays size={20} />
        View All Slots
        <ChevronRight size={18} />
      </button>

      {/* Selected Slot */}

      {selectedTime && (

        <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-4">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                Selected Appointment
              </p>

              <h4 className="mt-1 text-lg font-black text-slate-900">
                {provider?.meta?.hospitalName || "Clinic"}
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                {formatDay(currentDay.date, selectedDay)}
                {" • "}
                {selectedTime.time}
              </p>

            </div>

            <div className="text-right">

              <p className="text-2xl font-black text-cyan-700">
                ₹{selectedTime.fee}
              </p>

              <p className="text-xs text-slate-500">
                Consultation Fee
              </p>

            </div>

          </div>

        </div>

      )}

    </div>

          {/* Bottom Continue Button */}

      <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4">

        <button
          disabled={!selectedTime}
          onClick={() =>
            navigate(`/provider/doctor/${provider.id}/patient`, {
              state: {
                provider,

                consultType,

                slot: selectedTime.slot,

                day: currentDay,

                fee: selectedTime.fee,
              },
            })
          }
          className={`w-full rounded-2xl py-4 text-lg font-black transition-all ${
            selectedTime
              ? "bg-cyan-600 text-white shadow-lg active:scale-[0.98]"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          {selectedTime
            ? "Continue"
            : "Select a Slot"}
        </button>

      </div>

    </section>
  );
}