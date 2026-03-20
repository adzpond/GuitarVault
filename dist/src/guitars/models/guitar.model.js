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
exports.Guitar = void 0;
const graphql_1 = require("@nestjs/graphql");
const gallery_photo_model_1 = require("./gallery-photo.model");
const maintenance_record_model_1 = require("./maintenance-record.model");
let Guitar = class Guitar {
    id;
    brand;
    model;
    variant;
    colour;
    pickupConfiguration;
    serialNumber;
    yearOfManufacture;
    notes;
    photoPath;
    isFavourite;
    valuation;
    purchasePrice;
    purchaseDate;
    photos;
    maintenanceRecords;
    createdAt;
};
exports.Guitar = Guitar;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], Guitar.prototype, "id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], Guitar.prototype, "brand", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], Guitar.prototype, "model", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "variant", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "colour", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "pickupConfiguration", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "serialNumber", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int, { nullable: true }),
    __metadata("design:type", Number)
], Guitar.prototype, "yearOfManufacture", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "notes", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], Guitar.prototype, "photoPath", void 0);
__decorate([
    (0, graphql_1.Field)({ defaultValue: false }),
    __metadata("design:type", Boolean)
], Guitar.prototype, "isFavourite", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float, { nullable: true }),
    __metadata("design:type", Number)
], Guitar.prototype, "valuation", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float, { nullable: true }),
    __metadata("design:type", Number)
], Guitar.prototype, "purchasePrice", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", Date)
], Guitar.prototype, "purchaseDate", void 0);
__decorate([
    (0, graphql_1.Field)(() => [gallery_photo_model_1.GalleryPhoto], { defaultValue: [] }),
    __metadata("design:type", Array)
], Guitar.prototype, "photos", void 0);
__decorate([
    (0, graphql_1.Field)(() => [maintenance_record_model_1.MaintenanceRecord], { defaultValue: [] }),
    __metadata("design:type", Array)
], Guitar.prototype, "maintenanceRecords", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", Date)
], Guitar.prototype, "createdAt", void 0);
exports.Guitar = Guitar = __decorate([
    (0, graphql_1.ObjectType)()
], Guitar);
//# sourceMappingURL=guitar.model.js.map