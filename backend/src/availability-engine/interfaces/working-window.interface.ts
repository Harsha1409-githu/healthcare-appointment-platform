import { SlotType } from "../../slot/slot.entity";

export interface WorkingWindow {
  dayOfWeek: string;

  startTime: string;

  endTime: string;

  slotDuration: number;

  consultType: SlotType;
}