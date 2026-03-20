import { Mutation, Query, Resolver, Args, Int } from '@nestjs/graphql';
import { Guitar } from './models/guitar.model';
import { GuitarsService } from './guitars.service';
import { UpdateGuitarInput } from './dto/update-guitar.input';
import { CreateGuitarInput } from './dto/create-guitar.input';

@Resolver(() => Guitar)
export class GuitarsResolver {
  constructor(private guitarsService: GuitarsService) {}

  @Query(() => [Guitar], { name: 'guitars' })
  async getGuitars(): Promise<Guitar[]> {
    return this.guitarsService.findAll();
  }

  @Mutation(() => Guitar, { name: 'updateGuitar' })
  async updateGuitar(@Args('input') input: UpdateGuitarInput): Promise<Guitar> {
    return this.guitarsService.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteGuitar' })
  async deleteGuitar(@Args('id', { type: () => Int }) id: number): Promise<boolean> {
    return this.guitarsService.delete(id);
  }

  @Mutation(() => Guitar, { name: 'createGuitar' })
  async createGuitar(@Args('input') input: CreateGuitarInput): Promise<Guitar> {
    return this.guitarsService.create(input);
  }

  @Mutation(() => Guitar, { name: 'addGalleryPhoto' })
  async addGalleryPhoto(
    @Args('guitarId', { type: () => Int }) guitarId: number,
    @Args('url') url: string,
    @Args('caption', { nullable: true }) caption?: string,
  ): Promise<Guitar> {
    return this.guitarsService.addPhoto(guitarId, url, caption);
  }

  @Mutation(() => Guitar, { name: 'addMaintenanceRecord' })
  async addMaintenanceRecord(
    @Args('guitarId', { type: () => Int }) guitarId: number,
    @Args('type') type: string,
    @Args('notes', { nullable: true }) notes?: string,
    @Args('date', { type: () => Date, nullable: true }) date?: Date,
  ): Promise<Guitar> {
    return this.guitarsService.addMaintenanceRecord(guitarId, type, notes, date);
  }
}
