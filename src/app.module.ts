import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { BrandsModule } from './brands/brands.module';
import { ModelsModule } from './models/models.module';
import { VariantsModule } from './variants/variants.module';
import { ColorsModule } from './colors/colors.module';
import { PickupsModule } from './pickups/pickups.module';
import { GuitarsModule } from './guitars/guitars.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    }),
    PrismaModule,
    BrandsModule,
    ModelsModule,
    VariantsModule,
    ColorsModule,
    PickupsModule,
    GuitarsModule,
  ],
})
export class AppModule {}
