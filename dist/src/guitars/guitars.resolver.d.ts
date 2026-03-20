import { Guitar } from './models/guitar.model';
import { GuitarsService } from './guitars.service';
import { UpdateGuitarInput } from './dto/update-guitar.input';
import { CreateGuitarInput } from './dto/create-guitar.input';
export declare class GuitarsResolver {
    private guitarsService;
    constructor(guitarsService: GuitarsService);
    getGuitars(): Promise<Guitar[]>;
    updateGuitar(input: UpdateGuitarInput): Promise<Guitar>;
    deleteGuitar(id: number): Promise<boolean>;
    createGuitar(input: CreateGuitarInput): Promise<Guitar>;
    addGalleryPhoto(guitarId: number, url: string, caption?: string): Promise<Guitar>;
    addMaintenanceRecord(guitarId: number, type: string, notes?: string, date?: Date): Promise<Guitar>;
}
