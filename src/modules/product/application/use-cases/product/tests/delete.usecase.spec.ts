import { makeProduct } from 'tests/factories';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IProductRepository } from '@/modules/product/application/repositories';
import { DeleteProductUseCase } from '@/modules/product/application/use-cases';
import { InvalidInputException } from '@/shared/exceptions';

describe('DeleteProductUseCase', () => {
  let sut: DeleteProductUseCase;
  let repository: IProductRepository;

  beforeEach(() => {
    repository = {
      findById: vi.fn(),
      delete: vi.fn(),
    } as unknown as IProductRepository;

    sut = new DeleteProductUseCase(repository);
  });

  it('should be able to delete a product', async () => {
    const entity = makeProduct({
      // Add properties here
    });

    vi.mocked(repository.findById).mockResolvedValue(entity);

    await sut.execute({ id: entity.id });

    expect(repository.findById).toHaveBeenCalledWith({ id: entity.id });
    expect(repository.delete).toHaveBeenCalledWith({ id: entity.id });
  });

  it('should not be able to delete a non-existing product', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(sut.execute({ id: 'non-existing-id' })).rejects.toThrow(
      InvalidInputException,
    );
    expect(repository.delete).not.toHaveBeenCalled();
  });
});
