import { useState } from "react";

export const BOOKING_STEPS = {
  ITEMS: 0,
  COLLECTION: 1,
  PROVIDER: 2,
  REVIEW: 3,
  CONFIRM: 4,
};

export default function useBooking() {
  const [step, setStep] = useState(BOOKING_STEPS.ITEMS);

  return {
    step,
    setStep,
    nextStep: () =>
      setStep((s) => Math.min(s + 1, BOOKING_STEPS.CONFIRM)),
    previousStep: () =>
      setStep((s) => Math.max(s - 1, BOOKING_STEPS.ITEMS)),
  };
}