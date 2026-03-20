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
exports.BrandsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const brand_model_1 = require("./models/brand.model");
const brands_service_1 = require("./brands.service");
let BrandsResolver = class BrandsResolver {
    brandsService;
    constructor(brandsService) {
        this.brandsService = brandsService;
    }
    async getBrands() {
        return this.brandsService.findAll();
    }
};
exports.BrandsResolver = BrandsResolver;
__decorate([
    (0, graphql_1.Query)(() => [brand_model_1.Brand], { name: 'brands' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BrandsResolver.prototype, "getBrands", null);
exports.BrandsResolver = BrandsResolver = __decorate([
    (0, graphql_1.Resolver)(() => brand_model_1.Brand),
    __metadata("design:paramtypes", [brands_service_1.BrandsService])
], BrandsResolver);
//# sourceMappingURL=brands.resolver.js.map