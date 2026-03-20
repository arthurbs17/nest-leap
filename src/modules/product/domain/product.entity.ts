import { randomUUID } from 'node:crypto';

export interface ProductProps {
  id: string;

  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

type CreateProductInput = Optional<
  ProductProps,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

type UpdateProductInput = Partial<
  Omit<ProductProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>
>;

export class Product implements ProductProps {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  protected constructor(props: ProductProps) {
    Object.assign(this, props);
  }

  static create(props: CreateProductInput): Product {
    return new Product({
      ...props,
      id: props.id ?? randomUUID(),
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
      deletedAt: props.deletedAt ?? null,
    });
  }

  update(props: UpdateProductInput): void {
    Object.assign(this, { ...props, updatedAt: new Date() });
  }
}
