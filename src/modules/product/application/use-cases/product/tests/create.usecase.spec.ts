import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IProductRepository } from '@/modules/product/application/repositories';
import { CreateProductUseCase } from '@/modules/product/application/use-cases';

describe('CreateProductUseCase', () => {
  let sut: CreateProductUseCase;
  let repository: IProductRepository;

  beforeEach(() => {
    repository = {
      create: vi.fn(),
    } as unknown as IProductRepository;

    sut = new CreateProductUseCase(repository);
  });

  it('should be able to create a new product', async () => {
    const input = {
      // Add properties here
    };

    await sut.execute(input);

    expect(repository.create).toHaveBeenCalledWith(expect.any(Product));
  });
});
