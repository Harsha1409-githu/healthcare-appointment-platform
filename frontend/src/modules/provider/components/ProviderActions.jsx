import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProviderActions({ provider }) {
  const detailRoute = `/provider/${String(
    provider?.type || "provider"
  ).toLowerCase()}/${provider?.id}`;

  return (
    <Link
      to={detailRoute}
      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-cyan-600 py-3 text-sm font-black text-white active:scale-95"
    >
      View Details
      <ChevronRight size={16} />
    </Link>
  );
}