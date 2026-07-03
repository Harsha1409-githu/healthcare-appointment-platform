import { Controller, Get, Query } from '@nestjs/common';
import { NearbyService } from './nearby.service';

@Controller('nearby')
export class NearbyController {
  constructor(private readonly nearbyService: NearbyService) {}

  @Get()
  findNearby(
    @Query('type') type: 'DOCTOR' | 'HOSPITAL' | 'LAB' | 'PHARMACY' | 'RADIOLOGY',
    @Query('city') city?: string,
  ) {
    return this.nearbyService.findNearby(type, city);
  }
}
