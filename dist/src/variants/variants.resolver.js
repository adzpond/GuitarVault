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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const variant_model_1 = require("./models/variant.model");
const variants_service_1 = require("./variants.service");
const color_model_1 = require("../colors/models/color.model");
const pickup_model_1 = require("../pickups/models/pickup.model");
let VariantsResolver = class VariantsResolver {
    variantsService;
    constructor(variantsService) {
        this.variantsService = variantsService;
    }
    async getVariants() {
        return this.variantsService.findAll();
    }
    colors(variant) {
        return variant.colors?.map((vc) => vc.color) || [];
    }
    pickups(variant) {
        return variant.pickups?.map((vp) => vp.pickup) || [];
    }
};
exports.VariantsResolver = VariantsResolver;
__decorate([
    (0, graphql_1.Query)(() => [variant_model_1.Variant], { name: 'variants' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VariantsResolver.prototype, "getVariants", null);
__decorate([
    (0, graphql_1.ResolveField)(() => [color_model_1.Color]),
    __param(0, (0, graphql_1.Parent)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Array)
], VariantsResolver.prototype, "colors", null);
__decorate([
    (0, graphql_1.ResolveField)(() => [pickup_model_1.Pickup]),
    __param(0, (0, graphql_1.Parent)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Array)
], VariantsResolver.prototype, "pickups", null);
exports.VariantsResolver = VariantsResolver = __decorate([
    (0, graphql_1.Resolver)(() => variant_model_1.Variant),
    __metadata("design:paramtypes", [variants_service_1.VariantsService])
], VariantsResolver);
//# sourceMappingURL=variants.resolver.js.map