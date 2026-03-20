import { makeProduct } from 'tests/factories';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IProductRepository } from '@/modules/product/application/repositories';
import { UpdateProductUseCase } from '@/modules/product/application/use-cases';
import { InvalidInputException } from '@/shared/exceptions';

describe('UpdateProductUseCase', () => {
  let sut: UpdateProductUseCase;
  let repository: IProductRepository;

  beforeEach(() => {
    repository = {
      findById: vi.fn(),
      update: vi.fn(),
    } as unknown as IProductRepository;

    sut = new UpdateProductUseCase(repository);
  });

  it('should be able to update a product', async () => {
    const entity = makeProduct({
      // Add properties here
    });

    vi.mocked(repository.findById).mockResolvedValue(entity);

    await sut.execute({
      id: entity.id,
      // Add properties here
    });

    expect(repository.findById).toHaveBeenCalledWith({ id: entity.id });
    expect(repository.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: entity.id,
        // Add updated properties here
      }),
    );
  });

  it('should not be able to update a non-existing product', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(
      sut.execute({ id: 'non-existing-id' }),
    ).rejects.toThrow(InvalidInputException);
    expect(repository.update).not.toHaveBeenCalled();
  });
});
