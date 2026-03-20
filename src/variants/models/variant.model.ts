import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Model } from '../../models/models/model.model';
import { Color } from '../../colors/models/color.model';
import { Pickup } from '../../pickups/models/pickup.model';

@ObjectType()
export class Variant {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Int, { nullable: true })
  startYear?: number;

  @Field(() => Int, { nullable: true })
  endYear?: number;

  @Field(() => Int)
  modelId: number;

  @Field(() => Model)
  model: Model;

  @Field(() => [Color], { nullable: 'itemsAndList' })
  colors?: Color[];

  @Field(() => [Pickup], { nullable: 'itemsAndList' })
  pickups?: Pickup[];
}
