"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const model_model_1 = require("./models/model.model");
const models_service_1 = require("./models.service");
let ModelsResolver = class ModelsResolver {
    modelsService;
    constructor(modelsService) {
        this.modelsService = modelsService;
    }
    async getModels() {
        return this.modelsService.findAll();
    }
};
exports.ModelsResolver = ModelsResolver;
__decorate([
    (0, graphql_1.Query)(() => [model_model_1.Model], { name: 'models' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ModelsResolver.prototype, "getModels", null);
exports.ModelsResolver = ModelsResolver = __decorate([
    (0, graphql_1.Resolver)(() => model_model_1.Model),
    __metadata("design:paramtypes", [models_service_1.ModelsService])
], ModelsResolver);
//# sourceMappingURL=models.resolver.js.map