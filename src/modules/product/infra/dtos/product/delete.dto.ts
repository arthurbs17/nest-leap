import { z } from 'zod';
import { ZodValidationPipe } from '@/shared/http/pipes';

const deleteProductParamSchema = z.object({
  id: z.uuidv4(),
});

export const deleteProductParamValidationPipe = new ZodValidationPipe(
  deleteProductParamSchema,
);

export type DeleteProductParamSchema = z.infer<typeof deleteProductParamSchema>;
