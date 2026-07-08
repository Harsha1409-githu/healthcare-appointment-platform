import { Test, TestingModule } from '@nestjs/testing';
import { AvailabilityEngineService } from './availability-engine.service';

describe('AvailabilityEngineService', () => {
  let service: AvailabilityEngineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AvailabilityEngineService],
    }).compile();

    service = module.get<AvailabilityEngineService>(AvailabilityEngineService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
