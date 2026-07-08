import { GeneratedSlot } from "../interfaces/generated-slot.interface";

export interface LeavePeriod {
  startDate: string;
  endDate: string;
}

export class LeaveFilter {
  static removeLeaveSlots(
    slots: GeneratedSlot[],
    leaves: LeavePeriod[],
  ): GeneratedSlot[] {
    return slots.filter((slot) => {
      const slotDate = new Date(slot.date);

      return !leaves.some((leave) => {
        const start = new Date(leave.startDate);
        const end = new Date(leave.endDate);

        return slotDate >= start && slotDate <= end;
      });
    });
  }
}