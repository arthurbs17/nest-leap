import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ListProductUseCase } from '@/modules/product/application/use-cases';
import {
  type ListProductQuerySchema,
  listProductQueryValidationPipe,
} from '@/modules/product/infra/dtos';
import {
  ApiPaths,
  SwaggerTags,
} from '@/shared/libs/nest/config/swagger-constants';
import { buildResponseMeta } from '@/shared/utils/build-response-meta';

@ApiTags(SwaggerTags.PRODUCT)
@Controller(ApiPaths.PRODUCT)
@ApiBearerAuth()
export class ListProductController {
  constructor(private readonly useCase: ListProductUseCase) {}

  @Get()
  @ApiOperation({ summary: 'List product' })
  @ApiResponse({ status: 200, description: 'List of product' })
  async handle(
    @Query(listProductQueryValidationPipe) query: ListProductQuerySchema,
  ) {
    const { page, limit } = query;
    
    const { data, total } = await this.useCase.execute(query);

    const meta = buildResponseMeta({
      total,
      page,
      limit,
      listed: data.length,
    });

    return {
      data,
      meta,
    };
  }
}
