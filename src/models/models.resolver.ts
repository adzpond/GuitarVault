import { Query, Resolver } from '@nestjs/graphql';
import { Model } from './models/model.model';
import { ModelsService } from './models.service';

@Resolver(() => Model)
export class ModelsResolver {
  constructor(private modelsService: ModelsService) {}

  @Query(() => [Model], { name: 'models' })
  async getModels(): Promise<Model[]> {
    return this.modelsService.findAll();
  }
}
