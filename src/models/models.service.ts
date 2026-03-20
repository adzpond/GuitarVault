import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Model } from './models/model.model';

@Injectable()
export class ModelsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Model[]> {
    return this.prisma.model.findMany({
      include: {
        brand: true,
      },
    }) as unknown as Model[];
  }
}
