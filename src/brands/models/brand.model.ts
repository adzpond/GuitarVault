import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Model } from '../../models/models/model.model';

@ObjectType()
export class Brand {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => [Model], { nullable: 'itemsAndList' })
  models?: Model[];
}
