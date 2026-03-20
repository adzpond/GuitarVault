import { PrismaService } from '../prisma/prisma.service';
import { Pickup } from './models/pickup.model';
export declare class PickupsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Pickup[]>;
}
