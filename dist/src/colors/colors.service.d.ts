import { PrismaService } from '../prisma/prisma.service';
import { Color } from './models/color.model';
export declare class ColorsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Color[]>;
}
