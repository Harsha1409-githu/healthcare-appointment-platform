export default function BookingStepper({ steps = [], activeStep = 0 }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const active = index === activeStep;
          const done = index < activeStep;

          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-1 flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black ${
                    active || done
                      ? "bg-cyan-600 text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {done ? "✓" : index + 1}
                </div>

                <p
                  className={`mt-1 text-[10px] font-black ${
                    active ? "text-cyan-700" : "text-slate-500"
                  }`}
                >
                  {step}
                </p>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-1 h-0.5 flex-1 rounded-full ${
                    done ? "bg-cyan-600" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
