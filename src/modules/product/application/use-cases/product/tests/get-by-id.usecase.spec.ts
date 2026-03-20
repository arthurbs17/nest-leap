import { makeProduct } from 'tests/factories';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IProductRepository } from '@/modules/product/application/repositories';
import { GetProductByIdUseCase } from '@/modules/product/application/use-cases';
import { InvalidInputException } from '@/shared/exceptions';

describe('GetProductByIdUseCase', () => {
  let sut: GetProductByIdUseCase;
  let repository: IProductRepository;

  beforeEach(() => {
    repository = {
      findById: vi.fn(),
    } as unknown as IProductRepository;

    sut = new GetProductByIdUseCase(repository);
  });

  it('should be able to get a product by id', async () => {
    const entity = makeProduct({
      // Add properties here
    });

    vi.mocked(repository.findById).mockResolvedValue(entity);

    const result = await sut.execute({ id: entity.id });

    expect(repository.findById).toHaveBeenCalledWith({ id: entity.id });
    expect(result).toEqual(entity);
  });

  it('should not be able to get a non-existing product', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(sut.execute({ id: 'non-existing-id' })).rejects.toThrow(
      InvalidInputException,
    );
  });
});
