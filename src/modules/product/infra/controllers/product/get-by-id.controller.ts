import { Controller, Get, Param } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { GetProductByIdUseCase } from '@/modules/product/application/use-cases';
import {
  type GetProductByIdParamSchema,
  getProductByIdParamValidationPipe,
} from '@/modules/product/infra/dtos';
import {
  ApiPaths,
  SwaggerTags,
} from '@/shared/libs/nest/config/swagger-constants';

@ApiTags(SwaggerTags.PRODUCT)
@Controller(ApiPaths.PRODUCT)
@ApiBearerAuth()
export class GetProductByIdController {
  constructor(private readonly useCase: GetProductByIdUseCase) {}

  @Get('/:id')
  @ApiOperation({ summary: 'Get product by id' })
  @ApiResponse({ status: 200, description: 'Product found' })
  async handle(
    @Param(getProductByIdParamValidationPipe) params: GetProductByIdParamSchema,
  ) {
    return await this.useCase.execute(params);
  }
}
