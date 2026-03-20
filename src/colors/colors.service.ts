import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Color } from './models/color.model';

@Injectable()
export class ColorsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Color[]> {
    return this.prisma.color.findMany() as unknown as Color[];
  }
}
