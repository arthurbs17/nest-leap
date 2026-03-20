import { Body, Controller, HttpCode, HttpStatus, Param, Put } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateProductUseCase } from '@/modules/product/application/use-cases';
import {
  type UpdateProductBodySchema,
  type UpdateProductParamSchema,
  updateProductBodySwaggerSchema,
  updateProductBodyValidationPipe,
  updateProductParamValidationPipe,
} from '@/modules/product/infra/dtos';
import {
  ApiPaths,
  SwaggerTags,
} from '@/shared/libs/nest/config/swagger-constants';

@ApiTags(SwaggerTags.PRODUCT)
@Controller(ApiPaths.PRODUCT)
@ApiBearerAuth()
export class UpdateProductController {
  constructor(private readonly useCase: UpdateProductUseCase) {}

  @Put(':id')
  @ApiOperation({ summary: 'Update product' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Product updated' })
  @ApiBody({ schema: updateProductBodySwaggerSchema })
  @HttpCode(HttpStatus.NO_CONTENT)
  async handle(
    @Param(updateProductParamValidationPipe) param: UpdateProductParamSchema,
    @Body(updateProductBodyValidationPipe) body: UpdateProductBodySchema,
  ): Promise<void> {
    await this.useCase.execute({ id: param.id, ...body });
  }
}
