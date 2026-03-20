import { PrismaService } from '../prisma/prisma.service';
import { Model } from './models/model.model';
export declare class ModelsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Model[]>;
}
