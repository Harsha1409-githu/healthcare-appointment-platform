import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import api from "@/api/axios";

import ProviderHero from "../components/details/ProviderHero";
import ProviderAvailability from "../components/details/ProviderAvailability";
import ProviderBottomBar from "../components/details/ProviderBottomBar";

export default function ProviderDetail() {
  const { type, id } = useParams();
  const [searchParams] = useSearchParams();

  const consultType = ["IN_PERSON", "VIDEO", "HOME"].includes(
    searchParams.get("type")
  )
    ? searchParams.get("type")
    : "IN_PERSON";

  const [provider, setProvider] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProvider();
  }, [id, consultType]);

  const loadProvider = async () => {
    try {
      setLoading(true);

      if (String(type).toUpperCase() === "DOCTOR") {
        const doctorRes = await api.get(`/doctor/${id}`);

        const doctor = doctorRes.data;
        const fee = Number(doctor?.consultationFee || 0);

        const mappedProvider = {
          id: doctor.id,
          type: "DOCTOR",
          consultType,
          name: doctor.doctorName,
          image: doctor.profileImage,
          speciality: doctor.specialization,
          rating: doctor.rating || 0,
reviewCount: doctor.reviewCount || 0,
distance: doctor.distance || "",
          area:
            doctor.hospital?.address ||
            doctor.city ||
            doctor.hospital?.city ||
            "Nearby",
          mobile: doctor.mobile,
          actionLabel:
            consultType === "VIDEO"
              ? "Book Video"
              : consultType === "HOME"
                ? "Book Home Visit"
                : "Book Appointment",
          meta: {
            fee:
              consultType === "VIDEO"
                ? Math.max(fee - 100, 0)
                : consultType === "HOME"
                  ? fee + 400
                  : fee,
            experience: doctor.experience,
            qualification: doctor.qualification,
            hospitalName: doctor.hospital?.hospitalName,
          },
        };

        setProvider(mappedProvider);

        try {
          const slotRes = await api.get(
            `/slot/doctor/${id}/available?type=${consultType}`
          );

          console.log("REAL SLOT RESPONSE", slotRes.data);
          console.log("FIRST SLOT", slotRes.data[0]);
          console.log("CONSULT TYPE", consultType);
          setSlots(slotRes.data || []);
        } catch {
          setSlots([]);
        }

        return;
      }
    } catch (error) {
      console.error("Provider error:", error);
      setProvider(null);
    } finally {
      setLoading(false);
    }
  };

 const safeProvider = provider
  ? {
      ...provider,
      slots: slots || [],
    }
  : null;

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4f8fb] flex items-center justify-center">
        <Loader2 className="animate-spin text-cyan-600" size={36} />
      </main>
    );
  }

  if (!safeProvider) {
    return (
      <main className="min-h-screen bg-[#f4f8fb] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-6 text-center">
          <p className="font-black text-red-500">Provider not found</p>
        </div>
      </main>
    );
  }

  return (
   <main className="min-h-screen bg-[#f4f8fb] px-3 pt-3 pb-28">
      <div className="mx-auto max-w-md space-y-3">
        <ProviderHero provider={safeProvider} />
        <ProviderAvailability provider={safeProvider} />
      </div>

      <ProviderBottomBar provider={safeProvider} />
    </main>
  );
}