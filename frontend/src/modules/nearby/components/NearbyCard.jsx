import { ProviderCard } from "@/modules/provider";

export default function NearbyCard({ provider }) {
  return (
    <div className="min-w-[240px]">
      <ProviderCard
        provider={provider}
        compact
      />
    </div>
  );
}