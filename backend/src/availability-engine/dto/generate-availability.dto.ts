import { SlotType } from "../../slot/slot.entity";

export class GenerateAvailabilityDto {
  doctorId: string;

  startDate: string;

  endDate: string;

  consultType?: SlotType;
}