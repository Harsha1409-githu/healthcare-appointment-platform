import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  Phone,
  User,
  Users,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PatientDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const provider = state?.provider;
  const clinic = state?.clinic;
  const consultType = state?.consultType;
  const slot = state?.slot;
  const day = state?.day;

  const [patientType, setPatientType] = useState("self");

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    mobile: "",
  });

  const update = (key, value) =>
    setForm({
      ...form,
      [key]: value,
    });

  const canContinue =
    form.name &&
    form.age &&
    form.gender &&
    form.mobile.length >= 10;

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
              Patient Details
            </h1>

            <p className="text-sm text-slate-500">
              Step 2 of 4
            </p>

          </div>

        </div>

      </div>

      <div className="p-4 space-y-5">

        {/* Progress */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div className="text-center">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white font-black">
                ✓
              </div>

              <p className="mt-2 text-xs font-bold">
                Slot
              </p>

            </div>

            <div className="h-1 flex-1 bg-cyan-600 mx-2" />

            <div className="text-center">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white font-black">
                2
              </div>

              <p className="mt-2 text-xs font-bold">
                Patient
              </p>

            </div>

            <div className="h-1 flex-1 bg-slate-200 mx-2" />

            <div className="text-center">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-black">
                3
              </div>

              <p className="mt-2 text-xs">
                Review
              </p>

            </div>

            <div className="h-1 flex-1 bg-slate-200 mx-2" />

            <div className="text-center">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-black">
                4
              </div>

              <p className="mt-2 text-xs">
                Payment
              </p>

            </div>

          </div>

        </div>

        {/* Appointment */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <div className="flex justify-between">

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

          <div className="mt-4 space-y-2 text-sm">

            {consultType === "clinic" && (
              <p>
                🏥 {clinic?.hospital}
              </p>
            )}

            <p>
              📅 {day?.label}
            </p>

            <p>
              🕒 {slot}
            </p>

          </div>

        </div>

        {/* Patient Type */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h2 className="text-lg font-black mb-4">
            Who is this appointment for?
          </h2>

          <div className="grid grid-cols-2 gap-3">

            <button
              onClick={() => setPatientType("self")}
              className={`rounded-2xl border p-4 ${
                patientType === "self"
                  ? "border-cyan-600 bg-cyan-50"
                  : ""
              }`}
            >

              <User className="mx-auto" />

              <p className="mt-2 font-black">
                Myself
              </p>

            </button>

            <button
              onClick={() => setPatientType("other")}
              className={`rounded-2xl border p-4 ${
                patientType === "other"
                  ? "border-cyan-600 bg-cyan-50"
                  : ""
              }`}
            >

              <Users className="mx-auto" />

              <p className="mt-2 font-black">
                Someone Else
              </p>

            </button>

          </div>

        </div>

        {/* Form */}

        <div className="rounded-3xl bg-white p-5 shadow-sm space-y-4">

          <input
            placeholder="Full Name"
            className="w-full rounded-2xl border p-4"
            value={form.name}
            onChange={(e) =>
              update("name", e.target.value)
            }
          />

          <div className="grid grid-cols-2 gap-3">

            <input
              placeholder="Age"
              className="rounded-2xl border p-4"
              value={form.age}
              onChange={(e) =>
                update("age", e.target.value)
              }
            />

            <select
              className="rounded-2xl border p-4"
              value={form.gender}
              onChange={(e) =>
                update("gender", e.target.value)
              }
            >
              <option value="">
                Gender
              </option>

              <option>
                Male
              </option>

              <option>
                Female
              </option>

              <option>
                Other
              </option>

            </select>

          </div>

          <input
            placeholder="Mobile Number"
            className="w-full rounded-2xl border p-4"
            value={form.mobile}
            onChange={(e) =>
              update("mobile", e.target.value)
            }
          />

        </div>

      </div>

      {/* Continue */}

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4">

        <button
          disabled={!canContinue}
          onClick={() =>
           navigate(`/provider/doctor/${provider.id}/review`, {
  state: {
    ...state,
    patient: form,
  },
              }
            )
          }
          className={`w-full rounded-2xl py-4 text-lg font-black ${
            canContinue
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