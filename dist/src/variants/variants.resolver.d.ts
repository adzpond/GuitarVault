import { Variant } from './models/variant.model';
import { VariantsService } from './variants.service';
import { Color } from '../colors/models/color.model';
import { Pickup } from '../pickups/models/pickup.model';
export declare class VariantsResolver {
    private variantsService;
    constructor(variantsService: VariantsService);
    getVariants(): Promise<Variant[]>;
    colors(variant: any): Color[];
    pickups(variant: any): Pickup[];
}
