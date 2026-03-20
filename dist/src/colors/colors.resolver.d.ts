import { Color } from './models/color.model';
import { ColorsService } from './colors.service';
export declare class ColorsResolver {
    private colorsService;
    constructor(colorsService: ColorsService);
    getColors(): Promise<Color[]>;
}
