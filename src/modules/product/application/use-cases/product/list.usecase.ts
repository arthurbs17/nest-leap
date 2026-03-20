import { Injectable } from '@nestjs/common';
import {
  IProductRepository,
  type ListProductInput,
} from '@/modules/product/application/repositories';
import { Product } from '@/modules/product/domain';

type ListProductUseCaseRequest = ListProductInput;

interface ListProductUseCaseResponse {
  data: Product[];
  total: number;
}

@Injectable()
export class ListProductUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(
    input: ListProductUseCaseRequest,
  ): Promise<ListProductUseCaseResponse> {
    const [data, total] = await Promise.all([
      this.repository.list(input),
      this.repository.count(input),
    ]);

    return {
      data,
      total,
    };
  }
}
