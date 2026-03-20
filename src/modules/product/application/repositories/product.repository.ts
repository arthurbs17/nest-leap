import type { Product } from '@/modules/product/domain';
import type { OrderByInput, PaginationInput } from '@/shared/types/global';

export interface FindProductByIdInput {
  id: string;
}

export interface DeleteProductInput {
  id: string;
}

interface ListProductFilters {
  createdAtStartDate?: Date;
  createdAtEndDate?: Date;
}

export const ORDER_BY_PRODUCT_FIELDS_ENUM = [
  'id',
  'createdAt',
] as const;

export type OrderByProductFieldsEnum =
  (typeof ORDER_BY_PRODUCT_FIELDS_ENUM)[number];

export type ListProductInput = PaginationInput &
  ListProductFilters &
  OrderByInput<Product, OrderByProductFieldsEnum>;

export abstract class IProductRepository {
  abstract create(input: Product): Promise<void>;
  abstract findById(input: FindProductByIdInput): Promise<Product | null>;
  abstract list(input: ListProductInput): Promise<Product[]>;
  abstract count(input: ListProductInput): Promise<number>;
  abstract delete(input: DeleteProductInput): Promise<void>;
  abstract update(input: Product): Promise<void>;
}
