import { SlotType } from "../../slot/slot.entity";

export class AvailableSlotDto {
  date: string;

  startTime: string;

  endTime: string;

  consultType: SlotType;

  duration: number;

  available: boolean;
}