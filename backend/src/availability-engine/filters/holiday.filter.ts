import { GeneratedSlot } from "../interfaces/generated-slot.interface";

export interface Holiday {
  date: string;
  name?: string;
}

export class HolidayFilter {
  static removeHolidaySlots(
    slots: GeneratedSlot[],
    holidays: Holiday[],
  ): GeneratedSlot[] {
    return slots.filter((slot) => {
      return !holidays.some(
        (holiday) => holiday.date === slot.date,
      );
    });
  }
}