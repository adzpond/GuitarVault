import { Brand } from '../../brands/models/brand.model';
import { Variant } from '../../variants/models/variant.model';
export declare class Model {
    id: number;
    name: string;
    brandId: number;
    brand: Brand;
    variants?: Variant[];
}
