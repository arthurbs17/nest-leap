import { Injectable } from '@nestjs/common';
import { IProductRepository } from '@/modules/product/application/repositories';
import { InvalidInputException } from '@/shared/exceptions';

interface DeleteProductUseCaseRequest {
  id: string;
}

type DeleteProductUseCaseResponse = void;

@Injectable()
export class DeleteProductUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(
    input: DeleteProductUseCaseRequest,
  ): Promise<DeleteProductUseCaseResponse> {
    const { id } = input;
    
    const exists = await this.repository.findById({ id });

    if (!exists) {
      throw new InvalidInputException({
        message: 'Product not found',
        code: 'PRODUCT_NOT_FOUND',
        data: {
          id,
        },
      });
    }

    await this.repository.delete({ id });
  }
}
