import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('GraphQL Brands (e2e)', () => {
  let app: INestApplication;

  const mockPrismaService = {
    brand: {
      findMany: jest.fn().mockResolvedValue([
        { id: 1, name: 'Fender' }, 
        { id: 2, name: 'Gibson' }
      ]),
    },
    model: {
      findMany: jest.fn().mockResolvedValue([
        { id: 1, name: 'Stratocaster', brandId: 1, brand: { id: 1, name: 'Fender' } }
      ]),
    },
    variant: {
      findMany: jest.fn().mockResolvedValue([
        { 
          id: 1, 
          name: 'American Standard Stratocaster', 
          modelId: 1, 
          model: { id: 1, name: 'Stratocaster', brandId: 1, brand: { id: 1, name: 'Fender' } } 
        }
      ]),
    },
    color: {
      findMany: jest.fn().mockResolvedValue([{ id: 1, name: 'Sunburst' }]),
    },
    pickup: {
      findMany: jest.fn().mockResolvedValue([{ id: 1, configuration: 'SSS' }]),
    },
    $connect: jest.fn(),
    $disconnect: jest.fn(),
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(mockPrismaService)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    if (app) await app.close();
  });

  it('should query a list of brands successfully', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            brands {
              id
              name
            }
          }
        `,
      })
      .expect(200)
      .expect((res: request.Response) => {
        expect(res.body.data.brands).toBeDefined();
        expect(Array.isArray(res.body.data.brands)).toBeTruthy();
        expect(res.body.data.brands.length).toBe(2);
        expect(res.body.data.brands[0].name).toBe('Fender');
      });
  });

  it('should query a list of models with their brand successfully', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            models {
              id
              name
              brand {
                id
                name
              }
            }
          }
        `,
      })
      .expect(200)
      .expect((res: request.Response) => {
        expect(res.body.data.models).toBeDefined();
        expect(Array.isArray(res.body.data.models)).toBeTruthy();
        expect(res.body.data.models.length).toBe(1);
        expect(res.body.data.models[0].name).toBe('Stratocaster');
        expect(res.body.data.models[0].brand.name).toBe('Fender');
      });
  });

  it('should query a list of variants with their models and brands successfully', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            variants {
              id
              name
              model {
                id
                name
                brand {
                  id
                  name
                }
              }
            }
          }
        `,
      })
      .expect(200)
      .expect((res: request.Response) => {
        expect(res.body.data.variants).toBeDefined();
        expect(Array.isArray(res.body.data.variants)).toBeTruthy();
        expect(res.body.data.variants.length).toBe(1);
        expect(res.body.data.variants[0].name).toBe('American Standard Stratocaster');
        expect(res.body.data.variants[0].model.name).toBe('Stratocaster');
        expect(res.body.data.variants[0].model.brand.name).toBe('Fender');
      });
  });

  it('should query a list of colors successfully', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            colors {
              id
              name
            }
          }
        `,
      })
      .expect(200)
      .expect((res: request.Response) => {
        expect(res.body.data.colors).toBeDefined();
        expect(Array.isArray(res.body.data.colors)).toBeTruthy();
        expect(res.body.data.colors.length).toBe(1);
        expect(res.body.data.colors[0].name).toBe('Sunburst');
      });
  });

  it('should query a list of pickups successfully', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            pickups {
              id
              configuration
            }
          }
        `,
      })
      .expect(200)
      .expect((res: request.Response) => {
        expect(res.body.data.pickups).toBeDefined();
        expect(Array.isArray(res.body.data.pickups)).toBeTruthy();
        expect(res.body.data.pickups.length).toBe(1);
        expect(res.body.data.pickups[0].configuration).toBe('SSS');
      });
  });
});



