import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Brand } from '../../brands/models/brand.model';

import { Variant } from '../../variants/models/variant.model';

@ObjectType()
export class Model {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Int)
  brandId: number;

  @Field(() => Brand)
  brand: Brand;

  @Field(() => [Variant], { nullable: 'itemsAndList' })
  variants?: Variant[];
}
