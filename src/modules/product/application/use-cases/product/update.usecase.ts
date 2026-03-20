import { Injectable } from '@nestjs/common';
import { IProductRepository } from '@/modules/product/application/repositories';
import { InvalidInputException } from '@/shared/exceptions';

interface UpdateProductUseCaseRequest {
  id: string;
  // Add other properties to update
}

type UpdateProductUseCaseResponse = void;

@Injectable()
export class UpdateProductUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(
    input: UpdateProductUseCaseRequest,
  ): Promise<UpdateProductUseCaseResponse> {
    const { id, ...rest } = input;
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

    entity.update(rest);

    await this.repository.update(entity);
  }
}
