import { Field, Int, ObjectType, Float } from '@nestjs/graphql';
import { GalleryPhoto } from './gallery-photo.model';
import { MaintenanceRecord } from './maintenance-record.model';

@ObjectType()
export class Guitar {
  @Field(() => Int)
  id: number;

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

  @Field({ defaultValue: false })
  isFavourite: boolean;

  // Registry Pro
  @Field(() => Float, { nullable: true })
  valuation?: number;

  @Field(() => Float, { nullable: true })
  purchasePrice?: number;

  @Field({ nullable: true })
  purchaseDate?: Date;

  @Field(() => [GalleryPhoto], { defaultValue: [] })
  photos: GalleryPhoto[];

  @Field(() => [MaintenanceRecord], { defaultValue: [] })
  maintenanceRecords: MaintenanceRecord[];

  @Field()
  createdAt: Date;
}
