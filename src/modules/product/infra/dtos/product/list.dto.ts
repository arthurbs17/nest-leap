import { z } from 'zod';
import { ORDER_BY_PRODUCT_FIELDS_ENUM } from '@/modules/product/application/repositories';
import { paginationSchema } from '@/shared/http/dtos';
import { swaggerArrayResponse } from '@/shared/http/dtos/swagger-array-response';
import { ZodValidationPipe } from '@/shared/http/pipes';
import { ORDER_BY_DIRECTION_ENUM } from '@/shared/types/global';

const listProductQuerySchema = paginationSchema.extend({
  orderByField: z.enum(ORDER_BY_PRODUCT_FIELDS_ENUM).default('id'),
  orderByDirection: z.enum(ORDER_BY_DIRECTION_ENUM).default('asc'),
});

export const listProductQueryValidationPipe = new ZodValidationPipe(
  listProductQuerySchema,
);

export type ListProductQuerySchema = z.infer<typeof listProductQuerySchema>;

const responseSchema = z.object({
  // Add properties here
});

const { arraySchema, swaggerSchema } = swaggerArrayResponse(responseSchema);

export type ListProductResponseSchema = z.infer<typeof arraySchema>;

export const listProductResponseSwaggerSchema = swaggerSchema;
