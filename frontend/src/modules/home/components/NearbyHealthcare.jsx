import { useState } from "react";

import { NearbySection } from "@/modules/nearby";

const tabs = [
  {
    key: "DOCTOR",
    title: "Doctors",
    subtitle: "Doctors near you",
  },
  {
    key: "LAB",
    title: "Labs",
    subtitle: "Diagnostics nearby",
  },
  {
    key: "HOSPITAL",
    title: "Hospitals",
    subtitle: "Hospitals near you",
  },
  {
    key: "PHARMACY",
    title: "Pharmacy",
    subtitle: "Medicine delivery",
  },
];

export default function NearbyHealthcare() {
  const [active, setActive] = useState("DOCTOR");

  const current =
    tabs.find((tab) => tab.key === active) || tabs[0];

  return (
    <section className="mt-5">

      <div className="px-4">
        <h2 className="text-xl font-black text-slate-950">
          Nearby Healthcare
        </h2>

        <p className="text-xs text-slate-500 font-semibold mt-1">
          Discover services around your location
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 mt-4 pb-2">

        {tabs.map((tab) => (

          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-black whitespace-nowrap transition

            ${
              active === tab.key
                ? "bg-cyan-600 text-white"
                : "bg-white border border-slate-200 text-slate-700"
            }`}
          >
            {tab.title}
          </button>

        ))}

      </div>

      <NearbySection
        type={current.key}
        title=""
        subtitle={current.subtitle}
      />

    </section>
  );
}
