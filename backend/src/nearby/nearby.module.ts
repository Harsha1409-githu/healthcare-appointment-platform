import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { NearbyController } from './nearby.controller';
import { NearbyService } from './nearby.service';

import { Doctor } from '../doctor/doctor.entity';
import { Hospital } from '../hospital/hospital.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Doctor,
      Hospital,
    ]),
  ],
  controllers: [NearbyController],
  providers: [NearbyService],
  exports: [NearbyService],
})
export class NearbyModule {}
