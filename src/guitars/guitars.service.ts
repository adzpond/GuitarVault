import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Guitar } from './models/guitar.model';
import { UpdateGuitarInput } from './dto/update-guitar.input';
import { CreateGuitarInput } from './dto/create-guitar.input';

@Injectable()
export class GuitarsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Guitar[]> {
    return this.prisma.guitar.findMany({
      include: {
        photos: true,
        maintenanceRecords: true,
      },
      orderBy: { createdAt: 'desc' },
    }) as unknown as Guitar[];
  }

  async update(input: UpdateGuitarInput): Promise<Guitar> {
    const { id, ...data } = input;
    return this.prisma.guitar.update({
      where: { id },
      data,
      include: { photos: true, maintenanceRecords: true },
    }) as unknown as Guitar;
  }

  async delete(id: number): Promise<boolean> {
    await this.prisma.guitar.delete({ where: { id } });
    return true;
  }

  async create(input: CreateGuitarInput): Promise<Guitar> {
    return this.prisma.guitar.create({
      data: input,
      include: { photos: true, maintenanceRecords: true },
    }) as unknown as Guitar;
  }

  async addPhoto(guitarId: number, url: string, caption?: string): Promise<Guitar> {
    await this.prisma.galleryPhoto.create({
      data: { guitarId, url, caption }
    });
    return this.prisma.guitar.findUnique({
      where: { id: guitarId },
      include: { photos: true, maintenanceRecords: true }
    }) as unknown as Guitar;
  }

  async addMaintenanceRecord(guitarId: number, type: string, notes?: string, date?: Date): Promise<Guitar> {
    await this.prisma.maintenanceRecord.create({
      data: { guitarId, type, notes, date: date ?? new Date() }
    });
    return this.prisma.guitar.findUnique({
      where: { id: guitarId },
      include: { photos: true, maintenanceRecords: true }
    }) as unknown as Guitar;
  }
}
