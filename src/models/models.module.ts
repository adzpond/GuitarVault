import { Module } from '@nestjs/common';
import { ModelsService } from './models.service';
import { ModelsResolver } from './models.resolver';

@Module({
  providers: [ModelsResolver, ModelsService],
})
export class ModelsModule {}
