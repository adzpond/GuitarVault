import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MaintenanceRecord {
  @Field(() => Int)
  id: number;

  @Field()
  date: Date;

  @Field()
  type: string;

  @Field({ nullable: true })
  notes?: string;

  @Field(() => Int)
  guitarId: number;

  @Field()
  createdAt: Date;
}
