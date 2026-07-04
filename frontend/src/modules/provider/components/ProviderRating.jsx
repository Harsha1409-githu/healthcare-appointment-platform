import { Star } from "lucide-react";

export default function ProviderRating({ rating, reviewCount }) {
  if (!rating) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-black text-amber-700">
      <Star size={11} />
      {rating}
      {reviewCount ? ` (${reviewCount})` : ""}
    </span>
  );
}
