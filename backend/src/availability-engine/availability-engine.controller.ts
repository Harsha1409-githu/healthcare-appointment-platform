import { Controller, Get, Param, Query } from '@nestjs/common';
import { AvailabilityEngineService } from './availability-engine.service';

@Controller('availability-engine')
export class AvailabilityEngineController {
  constructor(
    private readonly availabilityEngineService: AvailabilityEngineService,
  ) {}

  @Get(':doctorId')
  async generate(
    @Param('doctorId') doctorId: string,
    @Query('date') date: string,
  ) {
    return this.availabilityEngineService.generateAvailability(
      doctorId,
      date,
    );
  }
}