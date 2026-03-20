import { Injectable } from '@nestjs/common';
import { IProductRepository } from '@/modules/product/application/repositories';
import { Product } from '@/modules/product/domain';
import { InvalidInputException } from '@/shared/exceptions';

interface GetProductByIdUseCaseRequest {
  id: string;
}

type GetProductByIdUseCaseResponse = Product;

@Injectable()
export class GetProductByIdUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(
    input: GetProductByIdUseCaseRequest,
  ): Promise<GetProductByIdUseCaseResponse> {
    const { id } = input;

    const entity = await this.repository.findById({ id });

    if (!entity) {
      throw new InvalidInputException({
        message: 'Product not found',
        code: 'PRODUCT_NOT_FOUND',
        data: {
          id,
        },
      });
    }

    return entity;
  }
}
