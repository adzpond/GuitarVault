import { Module } from '@nestjs/common';
import { GuitarsService } from './guitars.service';
import { GuitarsResolver } from './guitars.resolver';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [GuitarsService, GuitarsResolver],
})
export class GuitarsModule {}
