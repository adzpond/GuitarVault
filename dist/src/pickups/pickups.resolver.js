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
exports.PickupsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const pickup_model_1 = require("./models/pickup.model");
const pickups_service_1 = require("./pickups.service");
let PickupsResolver = class PickupsResolver {
    pickupsService;
    constructor(pickupsService) {
        this.pickupsService = pickupsService;
    }
    async getPickups() {
        return this.pickupsService.findAll();
    }
};
exports.PickupsResolver = PickupsResolver;
__decorate([
    (0, graphql_1.Query)(() => [pickup_model_1.Pickup], { name: 'pickups' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PickupsResolver.prototype, "getPickups", null);
exports.PickupsResolver = PickupsResolver = __decorate([
    (0, graphql_1.Resolver)(() => pickup_model_1.Pickup),
    __metadata("design:paramtypes", [pickups_service_1.PickupsService])
], PickupsResolver);
//# sourceMappingURL=pickups.resolver.js.map