import {
  ChevronRight,
  Star,
  ThumbsUp,
  BadgeCheck,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Arun Kumar",
    rating: 5,
    days: "2 days ago",
    comment:
      "Excellent doctor. Explained everything patiently and the treatment worked very well.",
  },
  {
    id: 2,
    name: "Priya S",
    rating: 5,
    days: "1 week ago",
    comment:
      "Very friendly and professional. Clinic was clean and appointment was on time.",
  },
];

export default function ProviderReviews() {
  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">

      <div className="flex items-center justify-between px-5 pt-5">

        <div>
          <h2 className="text-xl font-black text-slate-900">
            Patient Reviews
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Trusted by verified patients
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
          <ChevronRight size={18} />
        </button>

      </div>

      <div className="mt-6 flex items-center gap-5 px-5">

        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-3xl bg-amber-50">

          <h2 className="text-3xl font-black text-amber-600">
            4.8
          </h2>

          <div className="mt-1 flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                fill="#f59e0b"
                className="text-amber-500"
              />
            ))}
          </div>

        </div>

        <div>

          <h3 className="text-lg font-black text-slate-900">
            120 Reviews
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            98% patients recommend this doctor
          </p>

        </div>

      </div>

      <div className="space-y-4 p-5">

        {reviews.map((review) => (

          <div
            key={review.id}
            className="rounded-3xl bg-slate-50 p-4"
          >

            <div className="flex items-center justify-between">

              <div>

                <div className="flex items-center gap-2">

                  <h4 className="font-black">
                    {review.name}
                  </h4>

                  <BadgeCheck
                    size={15}
                    className="text-emerald-500"
                  />

                </div>

                <p className="text-xs text-slate-500">
                  {review.days}
                </p>

              </div>

              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-black text-amber-700">

                <Star
                  size={13}
                  fill="#f59e0b"
                />

                {review.rating}

              </div>

            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {review.comment}
            </p>

            <button className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-500">

              <ThumbsUp size={14} />

              Helpful

            </button>

          </div>

        ))}

      </div>

      <div className="px-5 pb-5">

        <button className="w-full rounded-2xl border border-cyan-100 bg-cyan-50 py-3 font-bold text-cyan-700">
          View All Reviews
        </button>

      </div>

    </section>
  );
}