import { Injectable } from '@nestjs/common';
import { Prisma } from '@/generated/prisma/client';
import type {
  DeleteProductInput,
  FindProductByIdInput,
  IProductRepository,
  ListProductInput,
  OrderByProductFieldsEnum,
} from '@/modules/product/application/repositories';
import { type Product } from '@/modules/product/domain';
import { ProductMapper } from '@/modules/product/infra/database/mappers';
import { PrismaService } from '@/shared/database';
import { OrderByInput } from '@/shared/types/global';
import { buildPaginationQuery } from '@/shared/utils/build-pagination-query';

@Injectable()
export class PrismaProductRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: Product): Promise<void> {
    const data = ProductMapper.toPersistence(input);

    await this.prisma.product.create({
      data,
    });
  }

  async findById(input: FindProductByIdInput): Promise<Product | null> {
    const { id } = input;

    const entity = await this.prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!entity) {
      return null;
    }

    return ProductMapper.toDomain(entity);
  }

  async delete(input: DeleteProductInput): Promise<void> {
    const { id } = input;

    await this.prisma.product.delete({
      where: {
        id,
      },
    });
  }

  async update(input: Product): Promise<void> {
    const { id, ...data } = ProductMapper.toPersistence(input);

    await this.prisma.product.update({
      where: {
        id,
      },
      data,
    });
  }

  async list(input: ListProductInput): Promise<Product[]> {
    const { orderByDirection, orderByField } = input;

    const where = this.buildWhereClause(input);
    const { take, skip } = buildPaginationQuery(input);

    const entities = await this.prisma.product.findMany({
      where,
      orderBy: this.buildOrderBy({ orderByDirection, orderByField }),
      take,
      skip,
    });

    return entities.map(ProductMapper.toDomain);
  }

  async count(input: ListProductInput): Promise<number> {
    const where = this.buildWhereClause(input);

    const count = await this.prisma.product.count({
      where,
    });

    return count;
  }

  private buildWhereClause(input: ListProductInput): Prisma.ProductWhereInput {
    const { createdAtEndDate, createdAtStartDate } = input;

    return {
      ...(createdAtStartDate && { createdAt: { gte: createdAtStartDate } }),
      ...(createdAtEndDate && { createdAt: { lte: createdAtEndDate } }),
      ...(createdAtStartDate &&
        createdAtEndDate && {
          createdAt: {
            gte: createdAtStartDate,
            lte: createdAtEndDate,
          },
        }),
    };
  }

  private buildOrderBy(
    input: OrderByInput<Product, OrderByProductFieldsEnum>,
  ): Prisma.ProductOrderByWithRelationInput {
    const { orderByDirection, orderByField } = input;

    if (!orderByDirection || !orderByField) {
      return {
        id: 'asc',
      };
    }

    const fieldMapper: Record<
      OrderByProductFieldsEnum,
      keyof Prisma.ProductOrderByWithRelationInput
    > = {
      id: 'id',
      createdAt: 'createdAt',
    };

    const field = fieldMapper[orderByField];

    if (!field) {
      return {
        id: 'asc',
      };
    }

    return {
      [field]: orderByDirection,
    };
  }
}
