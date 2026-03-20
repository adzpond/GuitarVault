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
exports.GuitarsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const guitar_model_1 = require("./models/guitar.model");
const guitars_service_1 = require("./guitars.service");
const update_guitar_input_1 = require("./dto/update-guitar.input");
const create_guitar_input_1 = require("./dto/create-guitar.input");
let GuitarsResolver = class GuitarsResolver {
    guitarsService;
    constructor(guitarsService) {
        this.guitarsService = guitarsService;
    }
    async getGuitars() {
        return this.guitarsService.findAll();
    }
    async updateGuitar(input) {
        return this.guitarsService.update(input);
    }
    async deleteGuitar(id) {
        return this.guitarsService.delete(id);
    }
    async createGuitar(input) {
        return this.guitarsService.create(input);
    }
    async addGalleryPhoto(guitarId, url, caption) {
        return this.guitarsService.addPhoto(guitarId, url, caption);
    }
    async addMaintenanceRecord(guitarId, type, notes, date) {
        return this.guitarsService.addMaintenanceRecord(guitarId, type, notes, date);
    }
};
exports.GuitarsResolver = GuitarsResolver;
__decorate([
    (0, graphql_1.Query)(() => [guitar_model_1.Guitar], { name: 'guitars' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "getGuitars", null);
__decorate([
    (0, graphql_1.Mutation)(() => guitar_model_1.Guitar, { name: 'updateGuitar' }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_guitar_input_1.UpdateGuitarInput]),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "updateGuitar", null);
__decorate([
    (0, graphql_1.Mutation)(() => Boolean, { name: 'deleteGuitar' }),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.Int })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "deleteGuitar", null);
__decorate([
    (0, graphql_1.Mutation)(() => guitar_model_1.Guitar, { name: 'createGuitar' }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_guitar_input_1.CreateGuitarInput]),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "createGuitar", null);
__decorate([
    (0, graphql_1.Mutation)(() => guitar_model_1.Guitar, { name: 'addGalleryPhoto' }),
    __param(0, (0, graphql_1.Args)('guitarId', { type: () => graphql_1.Int })),
    __param(1, (0, graphql_1.Args)('url')),
    __param(2, (0, graphql_1.Args)('caption', { nullable: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, String]),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "addGalleryPhoto", null);
__decorate([
    (0, graphql_1.Mutation)(() => guitar_model_1.Guitar, { name: 'addMaintenanceRecord' }),
    __param(0, (0, graphql_1.Args)('guitarId', { type: () => graphql_1.Int })),
    __param(1, (0, graphql_1.Args)('type')),
    __param(2, (0, graphql_1.Args)('notes', { nullable: true })),
    __param(3, (0, graphql_1.Args)('date', { type: () => Date, nullable: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, String, Date]),
    __metadata("design:returntype", Promise)
], GuitarsResolver.prototype, "addMaintenanceRecord", null);
exports.GuitarsResolver = GuitarsResolver = __decorate([
    (0, graphql_1.Resolver)(() => guitar_model_1.Guitar),
    __metadata("design:paramtypes", [guitars_service_1.GuitarsService])
], GuitarsResolver);
//# sourceMappingURL=guitars.resolver.js.map