import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  Download,
  Home,
  Hospital,
  MapPin,
  Receipt,
  UserRound,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BookingSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const provider = state?.provider;
  const clinic = state?.clinic;
  const patient = state?.patient;
  const day = state?.day;
  const slot = state?.slot;
  const consultType = state?.consultType;

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-md p-5">

        {/* Success */}

        <div className="mt-8 rounded-[32px] bg-white p-8 text-center shadow-sm">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">

            <BadgeCheck
              size={56}
              className="text-emerald-600"
            />

          </div>

          <h1 className="mt-6 text-3xl font-black text-slate-900">
            Booking Confirmed
          </h1>

          <p className="mt-3 text-slate-500">
            Your appointment has been booked successfully.
          </p>

          <div className="mt-6 inline-flex rounded-full bg-emerald-50 px-5 py-2">

            <span className="font-black text-emerald-700">
              Appointment ID : APT284763
            </span>

          </div>

        </div>

        {/* Doctor */}

        <div className="mt-5 rounded-[28px] bg-white p-5 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100">

              <UserRound
                size={30}
                className="text-cyan-700"
              />

            </div>

            <div>

              <h2 className="text-xl font-black">
                {provider?.name}
              </h2>

              <p className="text-slate-500">
                {provider?.speciality}
              </p>

            </div>

          </div>

        </div>

        {/* Appointment */}

        <div className="mt-5 rounded-[28px] bg-white p-5 shadow-sm">

          <h3 className="mb-5 text-xl font-black">
            Appointment Details
          </h3>

          {consultType === "clinic" && (

            <div className="mb-5 flex gap-3">

              <Hospital
                className="text-cyan-600"
                size={22}
              />

              <div>

                <p className="font-black">
                  {clinic?.hospital}
                </p>

                <p className="text-sm text-slate-500">
                  {clinic?.area}, {clinic?.city}
                </p>

              </div>

            </div>

          )}

          <div className="mb-5 flex gap-3">

            <CalendarDays
              className="text-cyan-600"
              size={22}
            />

            <div>

              <p className="font-black">
                {day?.label}
              </p>

            </div>

          </div>

          <div className="mb-5 flex gap-3">

            <Clock3
              className="text-cyan-600"
              size={22}
            />

            <div>

              <p className="font-black">
                {slot}
              </p>

            </div>

          </div>

          <div className="flex gap-3">

            <UserRound
              className="text-cyan-600"
              size={22}
            />

            <div>

              <p className="font-black">
                {patient?.name}
              </p>

              <p className="text-sm text-slate-500">
                {patient?.age} yrs • {patient?.gender}
              </p>

            </div>

          </div>

        </div>

        {/* Actions */}

        <div className="mt-5 space-y-3">

          <button className="flex w-full items-center justify-between rounded-2xl bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">

              <Receipt
                className="text-cyan-600"
              />

              <span className="font-black">
                Download Invoice
              </span>

            </div>

            <Download size={20} />

          </button>

          <button className="flex w-full items-center justify-between rounded-2xl bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">

              <CalendarDays
                className="text-cyan-600"
              />

              <span className="font-black">
                View My Appointments
              </span>

            </div>

          </button>

        </div>

        {/* Bottom Buttons */}

        <div className="mt-8 grid grid-cols-2 gap-3">

          <button
            onClick={() => navigate("/")}
            className="rounded-2xl border border-cyan-600 py-4 font-black text-cyan-700"
          >
            Home
          </button>

          <button
            onClick={() =>
              navigate("/appointments")
            }
            className="rounded-2xl bg-cyan-600 py-4 font-black text-white"
          >
            My Appointments
          </button>

        </div>

      </div>

    </div>
  );
}