import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Pickup } from './models/pickup.model';

@Injectable()
export class PickupsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Pickup[]> {
    return this.prisma.pickup.findMany() as unknown as Pickup[];
  }
}
