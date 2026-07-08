import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { AvailabilityEngineService } from "./availability-engine.service";
import { AvailabilityEngineController } from "./availability-engine.controller";
import { Appointment } from "../appointment/appointment.entity";
import { AppointmentFilter } from "./filters/appointment.filter";
import { DoctorAvailability } from "../availability/doctor-availability.entity";

@Module({
  imports: [
  TypeOrmModule.forFeature([
    DoctorAvailability,
    Appointment,
  ]),
],
  controllers: [AvailabilityEngineController],
  providers: [
  AvailabilityEngineService,
  AppointmentFilter,
],
  exports: [AvailabilityEngineService],
})
export class AvailabilityEngineModule {}