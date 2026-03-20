import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateProductUseCase } from '@/modules/product/application/use-cases';
import {
  type CreateProductBodySchema,
  createProductBodySwaggerSchema,
  createProductBodyValidationPipe,
} from '@/modules/product/infra/dtos';
import {
  ApiPaths,
  SwaggerTags,
} from '@/shared/libs/nest/config/swagger-constants';

@ApiTags(SwaggerTags.PRODUCT)
@Controller(ApiPaths.PRODUCT)
@ApiBearerAuth()
export class CreateProductController {
  constructor(private readonly useCase: CreateProductUseCase) {}

  @Post()
  @ApiOperation({ summary: 'Create product' })
  @ApiCreatedResponse({ description: 'Product created successfully' })
  @ApiBody({ schema: createProductBodySwaggerSchema })
  @HttpCode(HttpStatus.CREATED)
  async handle(
    @Body(createProductBodyValidationPipe) body: CreateProductBodySchema,
  ): Promise<void> {
    await this.useCase.execute(body);
  }
}
