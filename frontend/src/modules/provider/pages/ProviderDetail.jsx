import ProviderHero from "../components/details/ProviderHero";
import ProviderAbout from "../components/details/ProviderAbout";
import ProviderServices from "../components/details/ProviderServices";
import ProviderBottomBar from "../components/details/ProviderBottomBar";
import ProviderAvailability from "../components/details/ProviderAvailability";
import ProviderReviews from "../components/details/ProviderReviews";
import ProviderLocation from "../components/details/ProviderLocation";
import SimilarProviders from "../components/details/SimilarProviders";
import ConsultationOptions from "../components/details/ConsultationOptions";
const demoProvider = {
  type: "DOCTOR",
  name: "Dr Ravi Kumar",
  speciality: "Cardiologist",
  subtitle: "MBBS, MD",
  rating: 4.8,
  distance: "850 m",
  area: "Anna Nagar",
  about:
    "Dr Ravi Kumar is a Senior Cardiologist with 12+ years of experience in diagnosing and treating heart conditions.",
  meta: {
    experience: 12,
    fee: 800,
    hospitalName: "Apollo Hospital, Anna Nagar",
  },
  services: ["ECG", "Heart Check-up", "Consultation", "Follow-up"],
  actionLabel: "Book Appointment",
  route: "/doctors",
};

export default function ProviderDetail() {
  return (
    <main className="min-h-screen bg-[#f4f8fb] px-4 pt-4 pb-32">
      <div className="mx-auto max-w-md space-y-3">
        <ProviderHero provider={demoProvider} />
        <ProviderAbout provider={demoProvider} />
        <ProviderServices provider={demoProvider} />
        <ProviderAvailability provider={demoProvider} />
        <ConsultationOptions provider={demoProvider} />
        <ProviderReviews />
        <ProviderLocation provider={demoProvider} />
        <SimilarProviders />
      </div>

      <ProviderBottomBar provider={demoProvider} />
    </main>
  );
}