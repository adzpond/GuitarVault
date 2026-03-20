import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class GalleryPhoto {
  @Field(() => Int)
  id: number;

  @Field()
  url: string;

  @Field({ nullable: true })
  caption?: string;

  @Field(() => Int)
  guitarId: number;

  @Field()
  createdAt: Date;
}
