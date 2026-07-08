import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Clock3,
  Sun,
  Sunset,
  Moon,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

export default function ProviderSlots() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const provider = state?.provider;
  const clinic = state?.clinic;
  const consultType = state?.consultType || "clinic";

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState(null);

  const days = useMemo(() => {
    const arr = [];

    for (let i = 0; i < 10; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);

      arr.push({
        label:
          i === 0
            ? "Today"
            : i === 1
            ? "Tomorrow"
            : d.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              }),

        slots: Math.floor(Math.random() * 12) + 6,

        morning: [
          "09:00",
          "09:15",
          "09:30",
          "09:45",
          "10:00",
          "10:15",
          "10:30",
          "10:45",
        ],

        afternoon: [
          "01:00",
          "01:15",
          "01:30",
          "01:45",
          "02:00",
          "02:15",
          "02:30",
          "02:45",
        ],

        evening: [
          "05:00",
          "05:15",
          "05:30",
          "05:45",
          "06:00",
          "06:15",
          "06:30",
          "06:45",
        ],
      });
    }

    return arr;
  }, []);

  const day = days[selectedDay];

  const SlotSection = ({ icon: Icon, title, slots }) => (
    <div className="mt-8">

      <div className="mb-4 flex items-center gap-2">

        <Icon
          size={18}
          className="text-cyan-600"
        />

        <h3 className="text-lg font-black">
          {title}
        </h3>

      </div>

      <div className="grid grid-cols-4 gap-3">

        {slots.map((time) => (

          <button
            key={time}
            onClick={() =>
              setSelectedTime(time)
            }
            className={`rounded-2xl py-3 text-sm font-black transition ${
              selectedTime === time
                ? "bg-cyan-600 text-white"
                : "border border-cyan-200 bg-white text-cyan-700"
            }`}
          >
            {time}
          </button>

        ))}

      </div>

    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-28">

      <div className="sticky top-0 z-50 bg-white shadow-sm">

        <div className="flex items-center gap-3 p-4">

          <button
            onClick={() => navigate(-1)}
          >
            <ArrowLeft />
          </button>

          <div>

            <h1 className="text-xl font-black">
              {consultType === "clinic"
                ? "Clinic Visit"
                : "Video Consultation"}
            </h1>

            <p className="text-sm text-slate-500">
              {provider?.name}
            </p>

          </div>

        </div>

      </div>

      <div className="p-4">

        {consultType === "clinic" && (

          <div className="rounded-3xl bg-white p-5 shadow-sm">

            <h2 className="text-xl font-black">
              {clinic?.hospital}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {clinic?.area},{" "}
              {clinic?.city}
            </p>

          </div>

        )}

        <div className="mt-5 flex gap-3 overflow-x-auto pb-2">

          {days.map((item, index) => (

            <button
              key={index}
              onClick={() => {
                setSelectedDay(index);
                setSelectedTime(null);
              }}
              className={`min-w-[90px] rounded-2xl border px-4 py-3 transition ${
                selectedDay === index
                  ? "border-cyan-600 bg-cyan-50"
                  : "bg-white"
              }`}
            >

              <p className="font-black">
                {item.label}
              </p>

              <p className="mt-1 text-xs text-emerald-600">
                {item.slots} slots
              </p>

            </button>

          ))}

        </div>

        <SlotSection
          icon={Sun}
          title="Morning"
          slots={day.morning}
        />

        <SlotSection
          icon={Sunset}
          title="Afternoon"
          slots={day.afternoon}
        />

        <SlotSection
          icon={Moon}
          title="Evening"
          slots={day.evening}
        />

      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4">

        <button
          disabled={!selectedTime}
          onClick={() =>
            navigate(`/provider/doctor/${provider.id}/patient`, {
  state: {
    provider,
    clinic,
    consultType,
    slot: selectedTime,
    day,
  },
              }
            )
          }
          className={`w-full rounded-2xl py-4 text-lg font-black ${
            selectedTime
              ? "bg-cyan-600 text-white"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          Continue
        </button>

      </div>

    </div>
  );
}

