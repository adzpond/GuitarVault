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
exports.CreateGuitarInput = void 0;
const graphql_1 = require("@nestjs/graphql");
let CreateGuitarInput = class CreateGuitarInput {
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
};
exports.CreateGuitarInput = CreateGuitarInput;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "brand", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "model", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "variant", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "colour", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "pickupConfiguration", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "serialNumber", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int, { nullable: true }),
    __metadata("design:type", Number)
], CreateGuitarInput.prototype, "yearOfManufacture", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "notes", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateGuitarInput.prototype, "photoPath", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true, defaultValue: false }),
    __metadata("design:type", Boolean)
], CreateGuitarInput.prototype, "isFavourite", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float, { nullable: true }),
    __metadata("design:type", Number)
], CreateGuitarInput.prototype, "valuation", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float, { nullable: true }),
    __metadata("design:type", Number)
], CreateGuitarInput.prototype, "purchasePrice", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", Date)
], CreateGuitarInput.prototype, "purchaseDate", void 0);
exports.CreateGuitarInput = CreateGuitarInput = __decorate([
    (0, graphql_1.InputType)()
], CreateGuitarInput);
//# sourceMappingURL=create-guitar.input.js.map