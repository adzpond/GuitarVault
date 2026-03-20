import { Query, Resolver } from '@nestjs/graphql';
import { Brand } from './models/brand.model';
import { BrandsService } from './brands.service';

@Resolver(() => Brand)
export class BrandsResolver {
  constructor(private brandsService: BrandsService) {}

  @Query(() => [Brand], { name: 'brands' })
  async getBrands(): Promise<Brand[]> {
    return this.brandsService.findAll();
  }
}
