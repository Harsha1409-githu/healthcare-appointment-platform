import { GeneratedSlot } from "../interfaces/generated-slot.interface";

export interface BreakWindow {
  startTime: string;
  endTime: string;
}

export class BreakFilter {
  static removeBreakSlots(
    slots: GeneratedSlot[],
    breaks: BreakWindow[],
  ): GeneratedSlot[] {
    return slots.filter((slot) => {
      return !breaks.some((br) => {
        return (
          slot.startTime >= br.startTime &&
          slot.startTime < br.endTime
        );
      });
    });
  }
}