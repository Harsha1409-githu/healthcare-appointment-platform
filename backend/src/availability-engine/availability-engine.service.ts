import { Injectable } from '@nestjs/common';

import { SlotGenerator } from './generator/slot-generator';
import { GeneratedSlot } from './interfaces/generated-slot.interface';
import { AppointmentFilter } from './filters/appointment.filter';
import { WorkingWindow } from './interfaces/working-window.interface';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";


import { DoctorAvailability } from "../availability/doctor-availability.entity";
@Injectable()
export class AvailabilityEngineService {
 constructor(

  @InjectRepository(DoctorAvailability)
  private availabilityRepo: Repository<DoctorAvailability>,

  private appointmentFilter: AppointmentFilter,

) {}

  async getAvailableSlots(
    doctorId: string,
    date: string,
    consultType?: string,
  ) {

    /*
    STEP 1
    Load doctor's working hours
    */

    const workingWindows = await this.getWorkingWindows(
      doctorId,
      date,
    );

    /*
    STEP 2
    Generate slots
    */

    let generatedSlots: GeneratedSlot[] = [];

    for (const window of workingWindows) {

      const slots = SlotGenerator.generate(
        date,
        window,
      );

      generatedSlots.push(...slots);
    }

    /*
    STEP 3
    Remove booked appointments
    */

 generatedSlots =
  await this.appointmentFilter.apply(
    generatedSlots,
    doctorId,
    date,
  );

    /*
    STEP 4
    Remove breaks
    */

    generatedSlots =
      await this.applyBreaks(
        generatedSlots,
        doctorId,
        date,
      );

    /*
    STEP 5
    Remove leave
    */

    generatedSlots =
      await this.applyLeaves(
        generatedSlots,
        doctorId,
        date,
      );

    /*
    STEP 6
    Remove holidays
    */

    generatedSlots =
      await this.applyHolidays(
        generatedSlots,
        doctorId,
        date,
      );

    /*
    STEP 7
    Filter by consult type
    */

    if (consultType) {
      generatedSlots = generatedSlots.filter(
  slot =>
    slot.consultType === consultType ||
    slot.consultType === "BOTH",
);
    }

    return generatedSlots;
  }

  /*
  Temporary methods
  We'll implement them one by one.
  */

 private async getWorkingWindows(
  doctorId: string,
  date: string,
): Promise<WorkingWindow[]> {

  const dayOfWeek = new Date(date)
    .toLocaleDateString("en-US", {
      weekday: "long",
    })
    .toUpperCase();

  const windows = await this.availabilityRepo.find({
    where: {
      doctor: {
        id: doctorId,
      },
      dayOfWeek,
    },
    relations: {
      doctor: true,
    },
    order: {
      startTime: "ASC",
    },
  });

  return windows.map((w) => ({
    dayOfWeek: w.dayOfWeek,

    startTime: w.startTime,

    endTime: w.endTime,

    slotDuration: w.slotDuration,

    consultType: w.slotType,
  }));
}

 private async applyBreaks(
  slots: GeneratedSlot[],
  doctorId: string,
  date: string,
): Promise<GeneratedSlot[]> {
  return slots;
}
private async applyLeaves(
  slots: GeneratedSlot[],
  doctorId: string,
  date: string,
): Promise<GeneratedSlot[]> {
  return slots;
}

 private async applyHolidays(
  slots: GeneratedSlot[],
  doctorId: string,
  date: string,
): Promise<GeneratedSlot[]> {
  return slots;
}
}