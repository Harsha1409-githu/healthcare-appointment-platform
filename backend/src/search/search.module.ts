import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SearchController } from './search.controller';
import { SearchService } from './search.service';

import { Doctor } from '../doctor/doctor.entity';
import { Hospital } from '../hospital/hospital.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Doctor,
      Hospital,
    ]),
  ],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}
