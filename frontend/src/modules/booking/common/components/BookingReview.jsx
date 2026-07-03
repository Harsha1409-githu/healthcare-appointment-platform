import {
  CalendarDays,
  Clock,
  IndianRupee,
  MapPin,
  UserRound,
} from "lucide-react";

export default function BookingReview({
  patient,
  selectedTests,
  totalAmount,
  form,
}) {
  return (
    <section className="space-y-3">
      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
        <p className="text-xs font-black text-cyan-700">PATIENT</p>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50">
            <UserRound className="text-cyan-600" size={22} />
          </div>

          <div>
            <h3 className="font-black text-slate-950">
              {patient?.fullName}
            </h3>

            <p className="text-xs text-slate-500">
              {patient?.mobile}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
        <p className="text-xs font-black text-cyan-700">
          SELECTED TESTS
        </p>

        <div className="mt-3 space-y-2">
          {selectedTests.map((test) => (
            <div
              key={test.testName}
              className="flex items-center justify-between"
            >
              <span className="font-semibold">
                {test.testName}
              </span>

              <span className="font-black">
                ₹{test.price}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <CalendarDays size={17} className="text-cyan-600" />
          {form.preferredDate}
        </div>

        <div className="flex items-center gap-2">
          <Clock size={17} className="text-cyan-600" />
          {form.preferredTime}
        </div>

        <div className="flex items-start gap-2">
          <MapPin size={17} className="mt-0.5 text-cyan-600" />
          <span>{form.address}</span>
        </div>
      </div>

      <div className="rounded-3xl bg-cyan-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="font-bold">
            Total Amount
          </span>

          <div className="flex items-center text-2xl font-black">
            <IndianRupee size={18} />
            {totalAmount}
          </div>
        </div>
      </div>
    </section>
  );
}
