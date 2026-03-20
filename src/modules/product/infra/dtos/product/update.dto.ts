import type { SchemasObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { z } from 'zod';
import { ZodValidationPipe } from '@/shared/http/pipes';

const updateProductParamSchema = z.object({
  id: z.uuidv4(),
});

export const updateProductParamValidationPipe = new ZodValidationPipe(
  updateProductParamSchema,
);

export type UpdateProductParamSchema = z.infer<typeof updateProductParamSchema>;

const updateProductBodySchema = z.object({
  // Add properties here
}).partial();

export const updateProductBodyValidationPipe = new ZodValidationPipe(
  updateProductBodySchema,
);

export type UpdateProductBodySchema = z.infer<typeof updateProductBodySchema>;

export const updateProductBodySwaggerSchema = z.toJSONSchema(
  updateProductBodySchema,
) as SchemasObject;
