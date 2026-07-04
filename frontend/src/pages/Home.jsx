import { Navigate } from "react-router-dom";

import {
  HomeHeader,
  NearbyHealthcare,
} from "@/modules/home/components";

import { SearchBar } from "@/modules/search";
import { AppointmentSummaryCard } from "@/modules/appointments";

import HomeTabs from "../components/HomeTabs";
import Testimonials from "../components/Testimonials";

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

     

  <NearbyHealthcare />

      <HomeTabs />

      <Testimonials />
    </main>
  );
}