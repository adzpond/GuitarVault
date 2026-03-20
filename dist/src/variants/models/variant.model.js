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
exports.Variant = void 0;
const graphql_1 = require("@nestjs/graphql");
const model_model_1 = require("../../models/models/model.model");
const color_model_1 = require("../../colors/models/color.model");
const pickup_model_1 = require("../../pickups/models/pickup.model");
let Variant = class Variant {
    id;
    name;
    description;
    startYear;
    endYear;
    modelId;
    model;
    colors;
    pickups;
};
exports.Variant = Variant;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], Variant.prototype, "id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], Variant.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Variant.prototype, "description", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int, { nullable: true }),
    __metadata("design:type", Number)
], Variant.prototype, "startYear", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int, { nullable: true }),
    __metadata("design:type", Number)
], Variant.prototype, "endYear", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], Variant.prototype, "modelId", void 0);
__decorate([
    (0, graphql_1.Field)(() => model_model_1.Model),
    __metadata("design:type", model_model_1.Model)
], Variant.prototype, "model", void 0);
__decorate([
    (0, graphql_1.Field)(() => [color_model_1.Color], { nullable: 'itemsAndList' }),
    __metadata("design:type", Array)
], Variant.prototype, "colors", void 0);
__decorate([
    (0, graphql_1.Field)(() => [pickup_model_1.Pickup], { nullable: 'itemsAndList' }),
    __metadata("design:type", Array)
], Variant.prototype, "pickups", void 0);
exports.Variant = Variant = __decorate([
    (0, graphql_1.ObjectType)()
], Variant);
//# sourceMappingURL=variant.model.js.map