import { Pickup } from './models/pickup.model';
import { PickupsService } from './pickups.service';
export declare class PickupsResolver {
    private pickupsService;
    constructor(pickupsService: PickupsService);
    getPickups(): Promise<Pickup[]>;
}
