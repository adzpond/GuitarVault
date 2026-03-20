import { PrismaService } from '../prisma/prisma.service';
import { Guitar } from './models/guitar.model';
import { UpdateGuitarInput } from './dto/update-guitar.input';
import { CreateGuitarInput } from './dto/create-guitar.input';
export declare class GuitarsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Guitar[]>;
    update(input: UpdateGuitarInput): Promise<Guitar>;
    delete(id: number): Promise<boolean>;
    create(input: CreateGuitarInput): Promise<Guitar>;
    addPhoto(guitarId: number, url: string, caption?: string): Promise<Guitar>;
    addMaintenanceRecord(guitarId: number, type: string, notes?: string, date?: Date): Promise<Guitar>;
}
