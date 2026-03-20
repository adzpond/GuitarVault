import { Query, Resolver, ResolveField, Parent } from '@nestjs/graphql';
import { Variant } from './models/variant.model';
import { VariantsService } from './variants.service';
import { Color } from '../colors/models/color.model';
import { Pickup } from '../pickups/models/pickup.model';

@Resolver(() => Variant)
export class VariantsResolver {
  constructor(private variantsService: VariantsService) {}

  @Query(() => [Variant], { name: 'variants' })
  async getVariants(): Promise<Variant[]> {
    return this.variantsService.findAll();
  }

  @ResolveField(() => [Color])
  colors(@Parent() variant: any): Color[] {
    return variant.colors?.map((vc: any) => vc.color) || [];
  }

  @ResolveField(() => [Pickup])
  pickups(@Parent() variant: any): Pickup[] {
    return variant.pickups?.map((vp: any) => vp.pickup) || [];
  }
}
