import { Field, InputType, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateGuitarInput {
  @Field()
  brand: string;

  @Field()
  model: string;

  @Field({ nullable: true })
  variant?: string;

  @Field({ nullable: true })
  colour?: string;

  @Field({ nullable: true })
  pickupConfiguration?: string;

  @Field({ nullable: true })
  serialNumber?: string;

  @Field(() => Int, { nullable: true })
  yearOfManufacture?: number;

  @Field({ nullable: true })
  notes?: string;

  @Field({ nullable: true })
  photoPath?: string;

  @Field({ nullable: true, defaultValue: false })
  isFavourite?: boolean;

  @Field(() => Float, { nullable: true })
  valuation?: number;

  @Field(() => Float, { nullable: true })
  purchasePrice?: number;

  @Field({ nullable: true })
  purchaseDate?: Date;
}
