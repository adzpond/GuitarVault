import { Model } from './models/model.model';
import { ModelsService } from './models.service';
export declare class ModelsResolver {
    private modelsService;
    constructor(modelsService: ModelsService);
    getModels(): Promise<Model[]>;
}
