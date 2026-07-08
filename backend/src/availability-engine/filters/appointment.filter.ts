import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import {
  Appointment,
  AppointmentStatus,
} from "../../appointment/appointment.entity";

import { GeneratedSlot } from "../interfaces/generated-slot.interface";

@Injectable()
export class AppointmentFilter {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepo: Repository<Appointment>,
  ) {}

  async apply(
    slots: GeneratedSlot[],
    doctorId: string,
    date: string,
  ): Promise<GeneratedSlot[]> {

    const appointments =
      await this.appointmentRepo.find({
        where: {
          doctor: {
            id: doctorId,
          },
          status: AppointmentStatus.BOOKED,
        },
        relations: {
          slot: true,
        },
      });

    const booked = new Set(
      appointments
        .filter(a => a.slot.date === date)
        .map(a => `${a.slot.date}-${a.slot.startTime}`)
    );

    return slots.filter(slot => {

      const key =
        `${slot.date}-${slot.startTime}`;

      return !booked.has(key);

    });

  }
}