import { GeneratedSlot } from "./generated-slot.interface";

export interface AvailabilityResult {
  doctorId: string;

  generatedAt: Date;

  slots: GeneratedSlot[];
}