import { Injectable } from '@nestjs/common';
import { IProductRepository } from '@/modules/product/application/repositories';
import { Product } from '@/modules/product/domain';

interface CreateProductUseCaseRequest {
  // Add properties here
}

type CreateProductUseCaseResponse = void;

@Injectable()
export class CreateProductUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(
    input: CreateProductUseCaseRequest,
  ): Promise<CreateProductUseCaseResponse> {
    const entity = Product.create(input);

    await this.repository.create(entity);
  }
}
