import { Test, TestingModule } from '@nestjs/testing';
import { AvailabilityEngineController } from './availability-engine.controller';

describe('AvailabilityEngineController', () => {
  let controller: AvailabilityEngineController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AvailabilityEngineController],
    }).compile();

    controller = module.get<AvailabilityEngineController>(AvailabilityEngineController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
