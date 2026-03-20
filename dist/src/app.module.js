"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const path_1 = require("path");
const prisma_module_1 = require("./prisma/prisma.module");
const brands_module_1 = require("./brands/brands.module");
const models_module_1 = require("./models/models.module");
const variants_module_1 = require("./variants/variants.module");
const colors_module_1 = require("./colors/colors.module");
const pickups_module_1 = require("./pickups/pickups.module");
const guitars_module_1 = require("./guitars/guitars.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: (0, path_1.join)(process.cwd(), 'src/schema.gql'),
            }),
            prisma_module_1.PrismaModule,
            brands_module_1.BrandsModule,
            models_module_1.ModelsModule,
            variants_module_1.VariantsModule,
            colors_module_1.ColorsModule,
            pickups_module_1.PickupsModule,
            guitars_module_1.GuitarsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map