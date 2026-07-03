import { Navigate } from "react-router-dom";

import {
  HomeHeader,
  HomeSearch,
} from "@/modules/home/components";
import HomeSearchSuggestions from "../components/HomeSearchSuggestions";
import HomeTabs from "../components/HomeTabs";
import Testimonials from "../components/Testimonials";
import { AppointmentSummaryCard } from "@/modules/appointments";
import { SearchBar } from "@/modules/search";
import { NearbySection } from "@/modules/nearby";

export default function Home() {
  const patientToken = localStorage.getItem("patientToken");

  if (patientToken && !localStorage.getItem("selectedProfile")) {
    return <Navigate to="/patient/select-profile" replace />;
  }

  return (
    <main className="min-h-screen bg-[#f4fbff] overflow-x-hidden pb-28">
      <HomeHeader />

<SearchBar />

<AppointmentSummaryCard />

      <HomeSearchSuggestions />

      <NearbySection
  type="DOCTOR"
  title="Doctors Near You"
  subtitle="Based on your selected location"
/>

<NearbySection
  type="HOSPITAL"
  title="Hospitals Near You"
  subtitle="Trusted hospitals nearby"
/>

<NearbySection
  type="LAB"
  title="Labs Near You"
  subtitle="Home collection and reports"
/>

      <HomeTabs />

      <Testimonials />
    </main>
  );
}