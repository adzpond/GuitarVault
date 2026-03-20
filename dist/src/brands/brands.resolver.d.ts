import { Brand } from './models/brand.model';
import { BrandsService } from './brands.service';
export declare class BrandsResolver {
    private brandsService;
    constructor(brandsService: BrandsService);
    getBrands(): Promise<Brand[]>;
}
