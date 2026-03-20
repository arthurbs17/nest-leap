import type { SchemasObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { z } from 'zod';
import { ZodValidationPipe } from '@/shared/http/pipes';

const createProductBodySchema = z.object({
  // Add properties here
});

export const createProductBodyValidationPipe = new ZodValidationPipe(
  createProductBodySchema,
);

export type CreateProductBodySchema = z.infer<typeof createProductBodySchema>;

export const createProductBodySwaggerSchema = z.toJSONSchema(
  createProductBodySchema,
) as SchemasObject;