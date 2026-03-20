import { Query, Resolver } from '@nestjs/graphql';
import { Pickup } from './models/pickup.model';
import { PickupsService } from './pickups.service';

@Resolver(() => Pickup)
export class PickupsResolver {
  constructor(private pickupsService: PickupsService) {}

  @Query(() => [Pickup], { name: 'pickups' })
  async getPickups(): Promise<Pickup[]> {
    return this.pickupsService.findAll();
  }
}
