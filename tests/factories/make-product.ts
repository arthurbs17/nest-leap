import { Product, ProductProps } from "@/modules/product/domain";
import { faker } from "@faker-js/faker";

export function makeProduct(overrrides: Partial<ProductProps> = {}): Product {
  return Product.create({
    id: faker.string.uuid(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    deletedAt: null,
    ...overrrides
  })
}
