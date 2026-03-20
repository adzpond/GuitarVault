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
exports.Model = void 0;
const graphql_1 = require("@nestjs/graphql");
const brand_model_1 = require("../../brands/models/brand.model");
const variant_model_1 = require("../../variants/models/variant.model");
let Model = class Model {
    id;
    name;
    brandId;
    brand;
    variants;
};
exports.Model = Model;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], Model.prototype, "id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], Model.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], Model.prototype, "brandId", void 0);
__decorate([
    (0, graphql_1.Field)(() => brand_model_1.Brand),
    __metadata("design:type", brand_model_1.Brand)
], Model.prototype, "brand", void 0);
__decorate([
    (0, graphql_1.Field)(() => [variant_model_1.Variant], { nullable: 'itemsAndList' }),
    __metadata("design:type", Array)
], Model.prototype, "variants", void 0);
exports.Model = Model = __decorate([
    (0, graphql_1.ObjectType)()
], Model);
//# sourceMappingURL=model.model.js.map