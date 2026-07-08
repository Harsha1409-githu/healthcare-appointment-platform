import { SlotType } from "../../slot/slot.entity";

import { TimeUtil } from "../utils/time.util";

import { WorkingWindow } from "../interfaces/working-window.interface";
import { GeneratedSlot } from "../interfaces/generated-slot.interface";

export class SlotGenerator {
  static generate(
    date: string,
    window: WorkingWindow,
  ): GeneratedSlot[] {
    const slots: GeneratedSlot[] = [];

    const start = TimeUtil.toMinutes(window.startTime);
    const end = TimeUtil.toMinutes(window.endTime);

    let current = start;

    while (current + window.slotDuration <= end) {
      const startTime = TimeUtil.toTime(current);

      const endTime = TimeUtil.toTime(
        current + window.slotDuration,
      );

      slots.push({
        date,

        startTime,

        endTime,

        consultType: window.consultType,

        duration: window.slotDuration,

        available: true,
      });

      current += window.slotDuration;
    }

    return slots;
  }
}