import type { Prisma, Product as PrismaProduct } from '@/generated/prisma/client';
import { Product } from '@/modules/product/domain';

export class ProductMapper {
  static toDomain(data: PrismaProduct): Product {
    return Product.create({
      id: data.id,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
    });
  }

  static toPersistence(data: Product): Prisma.ProductUncheckedCreateInput {
    return {
      id: data.id,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
    };
  }
}
