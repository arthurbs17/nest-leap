import { Controller, Delete, HttpCode, HttpStatus, Param } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { DeleteProductUseCase } from '@/modules/product/application/use-cases';
import {
  type DeleteProductParamSchema,
  deleteProductParamValidationPipe,
} from '@/modules/product/infra/dtos';
import {
  ApiPaths,
  SwaggerTags,
} from '@/shared/libs/nest/config/swagger-constants';

@ApiTags(SwaggerTags.PRODUCT)
@Controller(ApiPaths.PRODUCT)
@ApiBearerAuth()
export class DeleteProductController {
  constructor(private readonly useCase: DeleteProductUseCase) {}

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete product' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Product deleted' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async handle(
    @Param(deleteProductParamValidationPipe) params: DeleteProductParamSchema,
  ): Promise<void> {
    await this.useCase.execute(params);
  }
}
