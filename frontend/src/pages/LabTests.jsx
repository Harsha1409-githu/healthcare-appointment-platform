import {
  BookingFooter,
  BookingReview,
  BookingStepper,
  BookingTimeline,
  InfoTile,
  OrderCard,
} from "@/modules/booking/common/components";
import {
  LabBookingTopBar,
  LabCart,
  LabCenterSelector,
  LabTestSelector,
  LocationPicker,
  ProfilePicker,
} from "@/modules/booking/lab/components";
import { Capacitor } from "@capacitor/core";
import { useLocation, useSearchParams } from "react-router-dom";
import { Checkout } from "capacitor-razorpay";
import {
  Activity,
  CalendarDays,
  Check,
  ClipboardList,
  Clock,
  Download,
  Droplets,
  FlaskConical,
  HeartPulse,
  IndianRupee,
  MapPin,
  ShieldCheck,
  UserRound,
  X,
  XCircle
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  useBooking,
  BOOKING_STEPS,
} from "@/modules/booking/common/hooks";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";

const tests = [
  { testName: "CBC Test", category: "Blood Test", price: 499, desc: "Complete blood count.", icon: Droplets },
  { testName: "Blood Sugar", category: "Diabetes", price: 299, desc: "Check glucose levels.", icon: Activity },
  { testName: "Lipid Profile", category: "Heart Health", price: 899, desc: "Cholesterol screening.", icon: HeartPulse },
  { testName: "Thyroid Profile", category: "Hormone Test", price: 699, desc: "TSH, T3 and T4 test.", icon: FlaskConical },
  { testName: "Vitamin D", category: "Vitamin Test", price: 799, desc: "Vitamin D deficiency test.", icon: ShieldCheck },
  { testName: "Liver Function", category: "Liver Health", price: 999, desc: "Liver wellness test.", icon: ClipboardList },
  { testName: "Kidney Function", category: "Kidney Health", price: 999, desc: "Kidney health markers.", icon: FlaskConical },
];

const cities = ["Chennai", "Bangalore", "Hyderabad", "Mumbai", "Delhi", "Pune"];

export default function LabTests() {
  const patient =
    JSON.parse(localStorage.getItem("patientUser") || "null") ||
    JSON.parse(localStorage.getItem("user") || "null");

  const savedProfile = JSON.parse(localStorage.getItem("selectedProfile") || "null");
  const savedCity = localStorage.getItem("selectedCity") || patient?.city || "Chennai";
const {
  step,
  setStep,
  nextStep,
  previousStep,
} = useBooking();
  const [profiles, setProfiles] = useState([]);
  const [activeProfile, setActiveProfile] = useState(savedProfile);
  const [showProfilePicker, setShowProfilePicker] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [searchParams] = useSearchParams();
const recommendationId = searchParams.get("recommendationId");
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [selectedTests, setSelectedTests] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [paying, setPaying] = useState(false);
  const location = useLocation();
  const [selectedLabCenter, setSelectedLabCenter] = useState(null);
const recommendationFromState = location.state?.recommendation;
  const [form, setForm] = useState({
    preferredDate: "",
    preferredTime: "08:00",
    city: savedCity,
    address: "",
  });

  useEffect(() => {
    fetchOrders();
    loadProfiles();
  }, []);

  useEffect(() => {
  const loadRecommendedTests = async () => {
    try {
      let recommendation = recommendationFromState;

      if (!recommendation && recommendationId) {
        const res = await api.get(`/recommendation/${recommendationId}`);
        recommendation = res.data;
      }

      if (!recommendation?.items?.length) return;

      const mappedTests = recommendation.items.map((item) => ({
        testName: item.name || item.testName,
        category: item.category || "Lab Test",
        price: Number(item.estimatedPrice || item.price || 0),
        desc:
          recommendation.clinicalReason ||
          recommendation.subtitle ||
          "Doctor recommended",
        icon: FlaskConical,
        recommended: true,
      }));

      setSelectedTests(mappedTests);
      setStep(BOOKING_STEPS.COLLECTION);

      toast.success("Doctor recommended tests added");
    } catch (error) {
      console.error("Recommendation load error:", error);
      toast.error("Could not load recommended tests");
    }
  };

  loadRecommendedTests();
}, [recommendationId, recommendationFromState, setStep]);

  const loadProfiles = async () => {
    try {
      if (!patient?.id) return;

      const res = await api.get(`/family-member/patient/${patient.id}`);

      const selfProfile = {
        id: patient.id,
        fullName: patient.fullName || "Me",
        relation: "SELF",
        gender: patient.gender,
        age: patient.age,
        mobile: patient.mobile,
        profileImage: patient.profileImage,
        isSelf: true,
      };

      const allProfiles = [selfProfile, ...(res.data || [])];
      setProfiles(allProfiles);

      if (!activeProfile?.id) {
        setActiveProfile(selfProfile);
        localStorage.setItem("selectedProfile", JSON.stringify(selfProfile));
      }
    } catch (error) {
      console.error("Profile load error:", error);
    }
  };

  const fetchOrders = async () => {
    try {
      if (!patient?.id) return;
      const res = await api.get(`/lab-test/orders/patient/${patient.id}`);
      setOrders(res.data || []);
    } catch (error) {
      console.error("Lab orders error:", error);
    }
  };

  const switchProfile = (profile) => {
    localStorage.setItem("selectedProfile", JSON.stringify(profile));
    setActiveProfile(profile);
    setShowProfilePicker(false);
    setExpandedOrder(null);
    toast.success(`Switched to ${profile.fullName}`);
    window.dispatchEvent(new Event("patientProfileUpdated"));
  };

  const switchCity = (city) => {
    localStorage.setItem("selectedCity", city);
    setForm((prev) => ({ ...prev, city }));
    setShowLocationPicker(false);
    toast.success(`Location changed to ${city}`);
  };

  const profileOrders = useMemo(() => {
    return orders.filter((order) => {
      if (!activeProfile) return true;
      if (activeProfile.isSelf) return !order.familyMemberId;
      return order.familyMemberId === activeProfile.id;
    });
  }, [orders, activeProfile]);

  const toggleTest = (test) => {
    setSelectedTests((prev) => {
      const exists = prev.some((item) => item.testName === test.testName);
      return exists
        ? prev.filter((item) => item.testName !== test.testName)
        : [...prev, test];
    });
  };

  const removeSelectedTest = (testName) => {
    setSelectedTests((prev) => prev.filter((item) => item.testName !== testName));
  };

  const totalAmount = selectedTests.reduce((sum, test) => sum + test.price, 0);

  const createLabOrderAfterPayment = async () => {
    await api.post("/lab-test/order", {
      patientId: patient.id,
      familyMemberId: activeProfile?.isSelf ? undefined : activeProfile?.id,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
      address: `${form.address}, ${form.city}`,
      tests: selectedTests.map((test) => ({
        testName: test.testName,
        category: test.category,
        price: test.price,
      })),
    });

    toast.success("Lab order booked successfully");

    setSelectedTests([]);
    setForm({
      preferredDate: "",
      preferredTime: "08:00",
      city: form.city,
      address: "",
    });

    fetchOrders();
  };

  const bookTest = async () => {
    if (!patient?.id) {
      toast.error("Patient not found. Please login again.");
      return;
    }

    if (!selectedTests.length || !form.preferredDate || !form.preferredTime || !form.address) {
      toast.error("Please select tests and fill all fields");
      return;
    }

    if (!Capacitor.isNativePlatform() && !window.Razorpay) {
      toast.error("Razorpay script not loaded");
      return;
    }

    try {
      setPaying(true);

      const orderRes = await api.post("/payment/order", {
        amount: Number(totalAmount),
      });

      const order = orderRes.data;

      const verifyAndBook = async (response) => {
        await api.post("/payment/verify", {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        await createLabOrderAfterPayment();
      };

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "TryDoc",
        description: "Lab Test Booking",
        order_id: order.id,
        prefill: {
          name: activeProfile?.fullName || patient?.fullName || "Patient",
          contact: activeProfile?.mobile || patient?.mobile || "",
        },
        theme: { color: "#0891b2" },
        modal: { ondismiss: () => setPaying(false) },
        handler: async (response) => {
          try {
            await verifyAndBook(response);
          } catch (error) {
            console.error("Lab order after payment error:", error);
            toast.error("Payment verified but booking failed");
          } finally {
            setPaying(false);
          }
        },
      };

      if (Capacitor.isNativePlatform()) {
        const razorpayResponse = await Checkout.open(options);
        const response = razorpayResponse?.response || razorpayResponse;
        await verifyAndBook(response);
        setPaying(false);
      } else {
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
      }
    } catch (error) {
      console.error("Lab payment error:", error);
      toast.error(error?.response?.data?.message || "Payment failed");
      setPaying(false);
    }
  };

  const cancelOrder = async (id) => {
    if (!window.confirm("Cancel this lab order?")) return;

    try {
      await api.patch(`/lab-test/order/${id}/cancel`);
      toast.success("Lab order cancelled");
      fetchOrders();
    } catch (error) {
      console.error("Cancel lab order error:", error);
      toast.error("Failed to cancel order");
    }
  };

  const categories = useMemo(
    () => ["ALL", ...new Set(tests.map((test) => test.category))],
    []
  );

  const filteredTests = tests.filter((test) => {
    const matchesSearch = `${test.testName} ${test.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "ALL" || test.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });
const goNext = () => {
  if (step === BOOKING_STEPS.PROVIDER && !selectedLabCenter) {
  toast.error("Please select a lab center");
  return;
}

  if (
    step === BOOKING_STEPS.COLLECTION &&
    (!form.preferredDate || !form.preferredTime || !form.address)
  ) {
    toast.error("Please complete collection details");
    return;
  }

  nextStep();
};

  return (
    <main className="min-h-screen bg-[#f4f8fb] pb-40">
      <PageHeader title="Lab Tests" subtitle="Book home sample collection" />

     <LabBookingTopBar
  city={form.city}
  activeProfile={activeProfile}
  patient={patient}
  onLocationClick={() => setShowLocationPicker(true)}
  onProfileClick={() => setShowProfilePicker(true)}
/>

<BookingStepper
  steps={["Tests", "Collection", "Lab", "Review", "Confirm"]}
  activeStep={step}
/>
      <div className="max-w-md mx-auto px-4">
 {step === BOOKING_STEPS.ITEMS && (
  <LabTestSelector
    search={search}
    setSearch={setSearch}
    categories={categories}
    categoryFilter={categoryFilter}
    setCategoryFilter={setCategoryFilter}
    filteredTests={filteredTests}
    selectedTests={selectedTests}
    toggleTest={toggleTest}
    TestCard={TestCard}
  />
)}

{step === BOOKING_STEPS.COLLECTION && (
  <LabCart
    selectedTests={selectedTests}
    activeProfile={activeProfile}
    patient={patient}
    totalAmount={totalAmount}
    form={form}
    setForm={setForm}
    removeSelectedTest={removeSelectedTest}
    InputBox={InputBox}
  />
)}

{step === BOOKING_STEPS.PROVIDER && (
  <LabCenterSelector
    city={form.city}
    selectedLabCenter={selectedLabCenter}
    setSelectedLabCenter={setSelectedLabCenter}
  />
)}

{step === BOOKING_STEPS.REVIEW && (
  <BookingReview
    patient={activeProfile || patient}
    selectedTests={selectedTests}
    labCenter={selectedLabCenter}
    totalAmount={totalAmount}
    form={form}
  />
)}

        <section className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-black text-slate-950">My Lab Orders</h2>

            <span className="text-xs font-black text-cyan-700">
              {profileOrders.length} Orders
            </span>
          </div>

          {profileOrders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 text-center">
              <FlaskConical className="text-slate-300 mx-auto" size={34} />

              <p className="font-black text-slate-900 mt-3">No lab orders yet</p>

              <p className="text-sm text-slate-500 mt-1">
                Add tests to book home sample collection.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {profileOrders.map((order) => (
                <LabOrderCard
                  key={order.id}
                  order={order}
                  expanded={expandedOrder === order.id}
                  onToggle={() =>
                    setExpandedOrder(expandedOrder === order.id ? null : order.id)
                  }
                  cancelOrder={cancelOrder}
                />
              ))}
            </div>
          )}
        </section>
      </div>

 {selectedTests.length > 0 && (
<BookingFooter
  amount={totalAmount}
  count={selectedTests.length}
  loading={paying}
  showBack={step > BOOKING_STEPS.ITEMS}
  onBack={previousStep}
 label={
  step === BOOKING_STEPS.CONFIRM
    ? "Confirm & Pay"
    : "Continue"
}

onClick={
  step === BOOKING_STEPS.CONFIRM
    ? bookTest
    : goNext
}
/>
)}

      {showProfilePicker && (
        <ProfilePicker
          profiles={profiles}
          activeProfile={activeProfile}
          onSelect={switchProfile}
          onClose={() => setShowProfilePicker(false)}
        />
      )}

      {showLocationPicker && (
        <LocationPicker
          city={form.city}
          onSelect={switchCity}
          onClose={() => setShowLocationPicker(false)}
        />
      )}
    </main>
  );
}

function TestCard({ test, selected, onSelect }) {
  const Icon = test.icon || FlaskConical;

  return (
    <div
      className={`rounded-3xl p-3 border shadow-sm transition ${
        selected
          ? "bg-cyan-600 text-white border-cyan-600"
          : "bg-white text-slate-950 border-slate-100"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-3 ${
          selected ? "bg-white/20" : "bg-cyan-50"
        }`}
      >
        <Icon className={selected ? "text-white" : "text-cyan-600"} size={21} />
      </div>

      <h3 className="text-sm font-black leading-tight">{test.testName}</h3>

      <p className={`text-xs mt-1 ${selected ? "text-cyan-50" : "text-slate-500"}`}>
        {test.category}
      </p>

      <p className={`text-[11px] mt-2 leading-snug ${selected ? "text-cyan-50" : "text-slate-500"}`}>
        {test.desc}
      </p>

      <div className="flex items-center justify-between mt-3">
        <p className="flex items-center text-lg font-black">
          <IndianRupee size={14} />
          {test.price}
        </p>

        <button
          type="button"
          onClick={onSelect}
          className={`px-3 py-1.5 rounded-full text-[11px] font-black active:scale-95 transition ${
            selected ? "bg-white text-cyan-700" : "bg-cyan-600 text-white"
          }`}
        >
          {selected ? "✓ Added" : "+ Add"}
        </button>
      </div>
    </div>
  );
}

function LabOrderCard({ order, expanded, onToggle, cancelOrder }) {
  return (
    <OrderCard
      orderNumber={order.orderNumber}
      title={`${order.items?.length || 0} Tests`}
      subtitle={`${order.preferredDate} • ${order.preferredTime}`}
      amount={order.totalAmount}
      status={order.status}
      expanded={expanded}
      onToggle={onToggle}
    >
      <BookingTimeline status={order.status} />

      <div className="mt-3 space-y-2">
        {order.items?.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-900">
                {item.testName}
              </p>

              <p className="text-xs text-slate-500">{item.category}</p>
            </div>

            <span className="flex items-center text-sm font-black text-slate-950">
              <IndianRupee size={12} />
              {item.price}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <InfoTile icon={CalendarDays} text={order.preferredDate} />
        <InfoTile icon={Clock} text={order.preferredTime} />
      </div>

      <InfoTile icon={MapPin} text={order.address} full />

      {order.status === "COMPLETED" && (
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white"
        >
          <Download size={17} />
          Download Report
        </button>
      )}

      {order.status === "BOOKED" && (
        <button
          type="button"
          onClick={() => cancelOrder(order.id)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-3 text-sm font-black text-white"
        >
          <XCircle size={17} />
          Cancel Order
        </button>
      )}
    </OrderCard>
  );
}

function InputBox({ type, value, onChange, icon: Icon }) {
  return (
    <label>
      <p className="text-xs font-black text-slate-700 mb-1.5">
        {type === "date" ? "Date" : "Time"}
      </p>

      <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-3">
        <Icon className="text-cyan-600 shrink-0" size={17} />

        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent outline-none text-sm text-slate-800"
        />
      </div>
    </label>
  );
}

