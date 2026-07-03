export default function BookingHeader({ eyebrow, title, subtitle, icon: Icon }) {
  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50">
            <Icon className="text-cyan-600" size={24} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="text-xs font-black text-cyan-700">{eyebrow}</p>
          )}

          <h1 className="truncate text-xl font-black text-slate-950">
            {title}
          </h1>

          {subtitle && (
            <p className="truncate text-sm font-semibold text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
