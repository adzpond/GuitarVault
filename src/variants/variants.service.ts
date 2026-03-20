import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Variant } from './models/variant.model';

@Injectable()
export class VariantsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Variant[]> {
    return this.prisma.variant.findMany({
      include: {
        model: {
          include: { brand: true },
        },
        colors: { include: { color: true } },
        pickups: { include: { pickup: true } },
      },
    }) as unknown as Variant[];
  }
}
