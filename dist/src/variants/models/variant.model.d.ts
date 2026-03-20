import { Model } from '../../models/models/model.model';
import { Color } from '../../colors/models/color.model';
import { Pickup } from '../../pickups/models/pickup.model';
export declare class Variant {
    id: number;
    name: string;
    description?: string;
    startYear?: number;
    endYear?: number;
    modelId: number;
    model: Model;
    colors?: Color[];
    pickups?: Pickup[];
}
