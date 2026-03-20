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
exports.GuitarsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GuitarsService = class GuitarsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.guitar.findMany({
            include: {
                photos: true,
                maintenanceRecords: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async update(input) {
        const { id, ...data } = input;
        return this.prisma.guitar.update({
            where: { id },
            data,
            include: { photos: true, maintenanceRecords: true },
        });
    }
    async delete(id) {
        await this.prisma.guitar.delete({ where: { id } });
        return true;
    }
    async create(input) {
        return this.prisma.guitar.create({
            data: input,
            include: { photos: true, maintenanceRecords: true },
        });
    }
    async addPhoto(guitarId, url, caption) {
        await this.prisma.galleryPhoto.create({
            data: { guitarId, url, caption }
        });
        return this.prisma.guitar.findUnique({
            where: { id: guitarId },
            include: { photos: true, maintenanceRecords: true }
        });
    }
    async addMaintenanceRecord(guitarId, type, notes, date) {
        await this.prisma.maintenanceRecord.create({
            data: { guitarId, type, notes, date: date ?? new Date() }
        });
        return this.prisma.guitar.findUnique({
            where: { id: guitarId },
            include: { photos: true, maintenanceRecords: true }
        });
    }
};
exports.GuitarsService = GuitarsService;
exports.GuitarsService = GuitarsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GuitarsService);
//# sourceMappingURL=guitars.service.js.map