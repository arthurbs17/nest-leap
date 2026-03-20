import { makeProduct } from 'tests/factories';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IProductRepository } from '@/modules/product/application/repositories';
import { ListProductUseCase } from '@/modules/product/application/use-cases';

describe('ListProductUseCase', () => {
  let sut: ListProductUseCase;
  let repository: IProductRepository;

  beforeEach(() => {
    repository = {
      list: vi.fn(),
      count: vi.fn(),
    } as unknown as IProductRepository;

    sut = new ListProductUseCase(repository);
  });

  it('should be able to list product', async () => {
    const entity = makeProduct({
      // Add properties here
    });

    vi.mocked(repository.list).mockResolvedValue([entity]);
    vi.mocked(repository.count).mockResolvedValue(1);

    const input = {
      page: 1,
      limit: 10,
    };

    const result = await sut.execute(input);

    expect(repository.list).toHaveBeenCalledWith(input);
    expect(repository.count).toHaveBeenCalledWith(input);
    expect(result.data).toEqual([entity]);
    expect(result.total).toEqual(1);
  });
});
