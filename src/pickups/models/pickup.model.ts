import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Pickup {
  @Field(() => Int)
  id: number;

  @Field()
  configuration: string;
}
