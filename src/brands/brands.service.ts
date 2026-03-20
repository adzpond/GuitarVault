import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Brand } from './models/brand.model';

@Injectable()
export class BrandsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Brand[]> {
    return this.prisma.brand.findMany();
  }
}
