import type { SchemasObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { z } from 'zod';
import { ZodValidationPipe } from '@/shared/http/pipes';

const getProductByIdParamSchema = z.object({
  id: z.uuidv4(),
});

export const getProductByIdParamValidationPipe = new ZodValidationPipe(
  getProductByIdParamSchema,
);

export type GetProductByIdParamSchema = z.infer<typeof getProductByIdParamSchema>;

const responseSchema = z.object({
  // Add properties here
});

export type GetProductByIdResponseSchema = z.infer<typeof responseSchema>;

export const getProductByIdResponseSwaggerSchema = z.toJSONSchema(
  responseSchema,
) as SchemasObject;
