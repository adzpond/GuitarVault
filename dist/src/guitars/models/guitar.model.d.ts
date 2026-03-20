import { GalleryPhoto } from './gallery-photo.model';
import { MaintenanceRecord } from './maintenance-record.model';
export declare class Guitar {
    id: number;
    brand: string;
    model: string;
    variant?: string;
    colour?: string;
    pickupConfiguration?: string;
    serialNumber?: string;
    yearOfManufacture?: number;
    notes?: string;
    photoPath?: string;
    isFavourite: boolean;
    valuation?: number;
    purchasePrice?: number;
    purchaseDate?: Date;
    photos: GalleryPhoto[];
    maintenanceRecords: MaintenanceRecord[];
    createdAt: Date;
}
