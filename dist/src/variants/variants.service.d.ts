import { PrismaService } from '../prisma/prisma.service';
import { Variant } from './models/variant.model';
export declare class VariantsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Variant[]>;
}
