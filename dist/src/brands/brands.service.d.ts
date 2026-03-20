import { PrismaService } from '../prisma/prisma.service';
import { Brand } from './models/brand.model';
export declare class BrandsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Brand[]>;
}
