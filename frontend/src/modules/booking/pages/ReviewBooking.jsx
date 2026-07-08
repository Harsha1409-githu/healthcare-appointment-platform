import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock3,
  Hospital,
  Video,
  User,
  ChevronRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ReviewBooking() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const {
    provider,
    clinic,
    consultType,
    patient,
    slot,
    day,
  } = state || {};

  const fee =
    consultType === "clinic"
      ? clinic?.fee || 800
      : 599;

  return (
    <div className="min-h-screen bg-slate-50 pb-32">

      {/* Header */}

      <div className="sticky top-0 z-50 border-b bg-white">

        <div className="flex items-center gap-3 p-4">

          <button onClick={() => navigate(-1)}>
            <ArrowLeft />
          </button>

          <div>

            <h1 className="text-xl font-black">
              Review Booking
            </h1>

            <p className="text-sm text-slate-500">
              Step 3 of 4
            </p>

          </div>

        </div>

      </div>

      <div className="space-y-5 p-4">

        {/* Progress */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div className="text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white">
                ✓
              </div>
              <p className="mt-2 text-xs font-bold">Slot</p>
            </div>

            <div className="mx-2 h-1 flex-1 bg-cyan-600" />

            <div className="text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white">
                ✓
              </div>
              <p className="mt-2 text-xs font-bold">Patient</p>
            </div>

            <div className="mx-2 h-1 flex-1 bg-cyan-600" />

            <div className="text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white">
                3
              </div>
              <p className="mt-2 text-xs font-bold">Review</p>
            </div>

            <div className="mx-2 h-1 flex-1 bg-slate-200" />

            <div className="text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                4
              </div>
              <p className="mt-2 text-xs">Payment</p>
            </div>

          </div>

        </div>

        {/* Doctor */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>

              <h2 className="text-lg font-black">
                {provider?.name}
              </h2>

              <p className="text-sm text-slate-500">
                {provider?.speciality}
              </p>

            </div>

            <BadgeCheck className="text-emerald-500" />

          </div>

        </div>

        {/* Appointment */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h3 className="mb-4 text-lg font-black">
            Appointment Details
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              {consultType === "clinic" ? (
                <Hospital className="text-cyan-600" />
              ) : (
                <Video className="text-cyan-600" />
              )}

              <div>

                <p className="font-black">
                  {consultType === "clinic"
                    ? clinic?.hospital
                    : "Video Consultation"}
                </p>

                {consultType === "clinic" && (
                  <p className="text-sm text-slate-500">
                    {clinic?.area}, {clinic?.city}
                  </p>
                )}

              </div>

            </div>

            <div className="flex items-center gap-3">

              <CalendarDays className="text-cyan-600" />

              <div>

                <p className="font-black">
                  {day?.label}
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Clock3 className="text-cyan-600" />

              <p className="font-black">
                {slot}
              </p>

            </div>

          </div>

        </div>

        {/* Patient */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h3 className="mb-4 text-lg font-black">
            Patient
          </h3>

          <div className="flex items-center gap-3">

            <User className="text-cyan-600" />

            <div>

              <p className="font-black">
                {patient?.name}
              </p>

              <p className="text-sm text-slate-500">
                {patient?.age} yrs • {patient?.gender}
              </p>

              <p className="text-sm text-slate-500">
                {patient?.mobile}
              </p>

            </div>

          </div>

        </div>

        {/* Bill */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h3 className="mb-4 text-lg font-black">
            Bill Details
          </h3>

          <div className="flex justify-between">

            <span>Consultation Fee</span>

            <span className="font-black">
              ₹{fee}
            </span>

          </div>

          <div className="mt-3 flex justify-between">

            <span>Platform Fee</span>

            <span className="font-black text-emerald-600">
              FREE
            </span>

          </div>

          <div className="mt-5 border-t pt-4 flex justify-between">

            <span className="text-lg font-black">
              Total
            </span>

            <span className="text-xl font-black text-cyan-700">
              ₹{fee}
            </span>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4">

        <button
          onClick={() =>
            navigate("/payment", {
  state,
})
          }
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 py-4 text-lg font-black text-white"
        >
          Continue to Payment
          <ChevronRight size={18} />
        </button>

      </div>

    </div>
  );
}