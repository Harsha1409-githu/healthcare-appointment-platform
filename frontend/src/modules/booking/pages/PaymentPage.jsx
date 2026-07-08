import {
  ArrowLeft,
  CreditCard,
  Landmark,
  Smartphone,
  Wallet,
  BadgePercent,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PaymentPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const fee =
    state?.consultType === "clinic"
      ? state?.clinic?.fee || 800
      : 599;

  const [method, setMethod] = useState("upi");

  const methods = [
    {
      id: "upi",
      title: "UPI",
      subtitle: "PhonePe, Google Pay, Paytm",
      icon: Smartphone,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      subtitle: "Visa, Mastercard, RuPay",
      icon: CreditCard,
    },
    {
      id: "netbanking",
      title: "Net Banking",
      subtitle: "All major banks",
      icon: Landmark,
    },
    {
      id: "wallet",
      title: "Wallet",
      subtitle: "Amazon Pay, Mobikwik",
      icon: Wallet,
    },
  ];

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
              Payment
            </h1>

            <p className="text-sm text-slate-500">
              Step 4 of 4
            </p>

          </div>

        </div>

      </div>

      <div className="space-y-5 p-4">

        {/* Doctor */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h2 className="text-lg font-black">
            {state?.provider?.name}
          </h2>

          <p className="text-sm text-slate-500">
            {state?.provider?.speciality}
          </p>

          <div className="mt-4 text-sm space-y-2">

            <p>
              📅 {state?.day?.label}
            </p>

            <p>
              🕒 {state?.slot}
            </p>

          </div>

        </div>

        {/* Coupon */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <button className="flex w-full items-center justify-between">

            <div className="flex items-center gap-3">

              <BadgePercent className="text-emerald-600" />

              <div>

                <p className="font-black">
                  Apply Coupon
                </p>

                <p className="text-sm text-slate-500">
                  Save on consultation fee
                </p>

              </div>

            </div>

            <span className="font-black text-cyan-600">
              View
            </span>

          </button>

        </div>

        {/* Payment Methods */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h3 className="mb-5 text-lg font-black">
            Choose Payment Method
          </h3>

          <div className="space-y-3">

            {methods.map((item) => {

              const Icon = item.icon;

              return (

                <button
                  key={item.id}
                  onClick={() =>
                    setMethod(item.id)
                  }
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 transition ${
                    method === item.id
                      ? "border-cyan-600 bg-cyan-50"
                      : "border-slate-200"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    <Icon
                      className="text-cyan-600"
                      size={22}
                    />

                    <div className="text-left">

                      <p className="font-black">
                        {item.title}
                      </p>

                      <p className="text-sm text-slate-500">
                        {item.subtitle}
                      </p>

                    </div>

                  </div>

                  <div
                    className={`h-5 w-5 rounded-full border-2 ${
                      method === item.id
                        ? "border-cyan-600 bg-cyan-600"
                        : "border-slate-300"
                    }`}
                  />

                </button>

              );

            })}

          </div>

        </div>

        {/* Bill */}

        <div className="rounded-3xl bg-white p-5 shadow-sm">

          <h3 className="mb-4 text-lg font-black">
            Bill Summary
          </h3>

          <div className="flex justify-between">

            <span>
              Consultation Fee
            </span>

            <span>
              ₹{fee}
            </span>

          </div>

          <div className="mt-3 flex justify-between">

            <span>
              Platform Fee
            </span>

            <span className="text-emerald-600">
              FREE
            </span>

          </div>

          <div className="mt-5 border-t pt-4 flex justify-between">

            <span className="text-lg font-black">
              Total
            </span>

            <span className="text-2xl font-black text-cyan-700">
              ₹{fee}
            </span>

          </div>

        </div>

      </div>

      {/* Pay Button */}

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4">

        <button
          onClick={() =>
            navigate("/booking-success", {
  state,
})
          }
          className="w-full rounded-2xl bg-cyan-600 py-4 text-lg font-black text-white"
        >
          Pay ₹{fee}
        </button>

      </div>

    </div>
  );
}