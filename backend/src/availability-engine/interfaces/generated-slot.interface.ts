import { SlotType } from "../../slot/slot.entity";

export interface GeneratedSlot {
  date: string;

  startTime: string;

  endTime: string;

  consultType: SlotType;

  duration: number;

  available: boolean;

}