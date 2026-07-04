import { Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import api from "@/api/axios";

import ProviderHero from "../components/details/ProviderHero";
import ProviderAbout from "../components/details/ProviderAbout";
import ProviderServices from "../components/details/ProviderServices";
import ProviderBottomBar from "../components/details/ProviderBottomBar";
import ProviderAvailability from "../components/details/ProviderAvailability";
import ProviderReviews from "../components/details/ProviderReviews";
import ProviderLocation from "../components/details/ProviderLocation";
import SimilarProviders from "../components/details/SimilarProviders";
import ConsultationOptions from "../components/details/ConsultationOptions";

export default function ProviderDetail() {
  const { type, id } = useParams();
  const [searchParams] = useSearchParams();

  const rawConsultType = searchParams.get("type");

const consultType = ["IN_PERSON", "VIDEO", "HOME"].includes(rawConsultType)
  ? rawConsultType
  : "IN_PERSON";

  const providerType = String(type || "").toUpperCase();

  const [provider, setProvider] = useState(null);
  const [slots, setSlots] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProvider();
  }, [providerType, id, consultType]);

  const loadProvider = async () => {
    try {
      setLoading(true);

      if (providerType === "DOCTOR") {
        const doctorRes = await api.get(`/doctor/${id}`);

        const providerData = mapDoctorToProvider(
          doctorRes.data,
          consultType
        );

        setProvider(providerData);

        try {
          const slotRes = await api.get(
            `/slot/doctor/${id}/available?type=${consultType}`
          );

          setSlots(slotRes.data || []);
        } catch {
          setSlots([]);
        }

        try {
          const reviewRes = await api.get(`/review/doctor/${id}`);
          setReviews(reviewRes.data || []);
        } catch {
          setReviews([]);
        }

        return;
      }

      if (providerType === "HOSPITAL") {
        const hospitalRes = await api.get(`/hospital/${id}`);
        setProvider(mapHospitalToProvider(hospitalRes.data));
        return;
      }

      setProvider(mockProvider(providerType, id));
    } catch (error) {
      console.error("Provider detail load error:", error);
      setProvider(null);
    } finally {
      setLoading(false);
    }
  };

  const safeProvider = useMemo(() => {
    if (!provider) return null;

    return {
      ...provider,
      slots,
      reviews,
    };
  }, [provider, slots, reviews]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4f8fb] flex items-center justify-center px-4">
        <div className="rounded-3xl bg-white border border-slate-100 p-6 text-center shadow-sm">
          <Loader2 className="mx-auto animate-spin text-cyan-600" size={34} />
          <p className="mt-3 font-bold text-slate-500">
            Loading provider...
          </p>
        </div>
      </main>
    );
  }

  if (!safeProvider) {
    return (
      <main className="min-h-screen bg-[#f4f8fb] flex items-center justify-center px-4">
        <div className="rounded-3xl bg-white border border-slate-100 p-6 text-center shadow-sm">
          <p className="text-lg font-black text-red-500">
            Provider not found
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f8fb] px-4 pt-4 pb-32">
      <div className="mx-auto max-w-md space-y-3">
        <ProviderHero provider={safeProvider} />
        <ProviderAbout provider={safeProvider} />
        <ProviderServices provider={safeProvider} />
        <ProviderAvailability provider={safeProvider} />
        <ConsultationOptions provider={safeProvider} />
        <ProviderReviews provider={safeProvider} />
        <ProviderLocation provider={safeProvider} />
        <SimilarProviders />
      </div>

      <ProviderBottomBar provider={safeProvider} />
    </main>
  );
}

function mapDoctorToProvider(doctor, consultType) {
  const normalFee = Number(doctor?.consultationFee || 0);
  const videoFee = Math.max(normalFee - 100, 0);
const homeFee = normalFee + 400;
 const isVideo = consultType === "VIDEO";
const isHome = consultType === "HOME";

  return {
    id: doctor.id,
type: "DOCTOR",
consultType,
name: doctor.doctorName,
    image: doctor.profileImage,
    speciality: doctor.specialization,
    subtitle: doctor.qualification,
    rating: 4.8,
    distance: "850 m",
    area:
      doctor.hospital?.address ||
      doctor.city ||
      doctor.hospital?.city ||
      "Nearby",
    city: doctor.city || doctor.hospital?.city,
    address: doctor.hospital?.address,
    mobile: doctor.mobile,
    about: `${doctor.doctorName} is a trusted ${
      doctor.specialization || "Specialist"
    } with ${doctor.experience || 0}+ years of experience.`,
    actionLabel: isVideo
  ? "Book Video Consult"
  : isHome
    ? "Book Home Visit"
    : "Book Appointment",

route: `/doctor/${doctor.id}?type=${
  isVideo ? "VIDEO" : isHome ? "HOME" : "IN_PERSON"
}`,
    services: [
      isVideo
  ? "Video Consultation"
  : isHome
    ? "Home Visit"
    : "In-Clinic Consultation",
      "Digital Prescription",
      "Follow-up Care",
      "Health Advice",
    ],
    meta: {
      experience: doctor.experience,
      fee: isVideo ? videoFee : isHome ? homeFee : normalFee,
      hospitalName: doctor.hospital?.hospitalName,
      qualification: doctor.qualification,
    },
  };
}

function mapHospitalToProvider(hospital) {
  return {
    id: hospital.id,
    type: "HOSPITAL",
    name: hospital.hospitalName,
    image: hospital.profileImage,
    subtitle: "Hospital",
    rating: 4.6,
    distance: "Nearby",
    area: hospital.address,
    city: hospital.city,
    address: hospital.address,
    mobile: hospital.mobile,
    openNow: true,
    about: `${hospital.hospitalName} is a verified healthcare provider in ${hospital.city}.`,
    actionLabel: "View Doctors",
    route: "/doctors",
    services: ["OPD", "Emergency", "Diagnostics", "Specialist Doctors"],
    meta: {
      hospitalName: hospital.hospitalName,
      state: hospital.state,
    },
  };
}

function mockProvider(type, id) {
  if (type === "LAB") {
    return {
      id,
      type: "LAB",
      name: "Apollo Diagnostics",
      subtitle: "Lab Tests at Home",
      rating: 4.8,
      distance: "2.1 km",
      area: "Anna Nagar",
      city: "Chennai",
      homeCollection: true,
      about:
        "Apollo Diagnostics provides certified lab tests with home sample collection and digital reports.",
      actionLabel: "Book Tests",
      route: "/patient/lab-tests",
      services: ["Home Collection", "Digital Reports", "Certified Lab"],
      meta: {
        fee: 499,
        reportTime: "24 hrs",
        hospitalName: "Apollo Diagnostics",
      },
    };
  }

  return {
    id,
    type,
    name: "Healthcare Provider",
    subtitle: type,
    rating: 4.7,
    distance: "Nearby",
    actionLabel: "Continue",
    route: "/home",
    services: ["Healthcare Service"],
    meta: {
      fee: 0,
    },
  };
}