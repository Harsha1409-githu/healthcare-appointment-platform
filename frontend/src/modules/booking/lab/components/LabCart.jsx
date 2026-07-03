import {
  CalendarDays,
  Clock,
  IndianRupee,
  Lock,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function LabCart({
  selectedTests,
  activeProfile,
  patient,
  totalAmount,
  form,
  setForm,
  removeSelectedTest,
  InputBox,
}) {
  if (selectedTests.length === 0) return null;

  return (
    <section className="mt-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black text-cyan-700">LAB CART</p>

          <h2 className="mt-1 text-xl font-black text-slate-950">
            {selectedTests.length} Tests Selected
          </h2>

          <p className="mt-1 text-xs font-bold text-slate-500">
            For {activeProfile?.fullName || patient?.fullName}
          </p>
        </div>

        <div className="flex items-center text-xl font-black text-slate-950">
          <IndianRupee size={17} />
          {totalAmount}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {selectedTests.map((test) => (
          <div
            key={test.testName}
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-900">
                {test.testName}
              </p>
              <p className="text-xs text-slate-500">₹{test.price}</p>
            </div>

            <button
              type="button"
              onClick={() => removeSelectedTest(test.testName)}
              className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-black text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <InputBox
          type="date"
          value={form.preferredDate}
          onChange={(e) =>
            setForm({
              ...form,
              preferredDate: e.target.value,
            })
          }
          icon={CalendarDays}
        />

        <InputBox
          type="time"
          value={form.preferredTime}
          onChange={(e) =>
            setForm({
              ...form,
              preferredTime: e.target.value,
            })
          }
          icon={Clock}
        />
      </div>

      <div className="mt-3">
        <p className="mb-1.5 text-xs font-black text-slate-700">
          Collection Address
        </p>

        <div className="flex gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
          <MapPin className="mt-0.5 shrink-0 text-cyan-600" size={17} />

          <textarea
            rows="3"
            placeholder={`Enter pickup address in ${form.city}`}
            value={form.address}
            onChange={(e) =>
              setForm({
                ...form,
                address: e.target.value,
              })
            }
            className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none"
          />
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
          <Lock size={12} />
          Secure Payment
        </span>

        <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-black text-cyan-700">
          <ShieldCheck size={12} />
          Razorpay
        </span>
      </div>
    </section>
  );
}
