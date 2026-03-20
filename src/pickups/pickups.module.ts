import { Module } from '@nestjs/common';
import { PickupsService } from './pickups.service';
import { PickupsResolver } from './pickups.resolver';

@Module({
  providers: [PickupsResolver, PickupsService],
})
export class PickupsModule {}
