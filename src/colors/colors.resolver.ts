import { Query, Resolver } from '@nestjs/graphql';
import { Color } from './models/color.model';
import { ColorsService } from './colors.service';

@Resolver(() => Color)
export class ColorsResolver {
  constructor(private colorsService: ColorsService) {}

  @Query(() => [Color], { name: 'colors' })
  async getColors(): Promise<Color[]> {
    return this.colorsService.findAll();
  }
}
