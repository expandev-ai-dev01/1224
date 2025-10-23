import { z } from 'zod';

/**
 * @summary
 * Reusable Zod validation schemas and helpers
 *
 * @module utils/validation
 */

// String validators
export const zString = z.string().min(1, 'Field is required');
export const zNullableString = (maxLength?: number) => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

export const zName = z.string().min(1).max(200);
export const zDescription = z.string().max(500);
export const zNullableDescription = z.string().max(500).nullable();

// Number validators
export const zNumber = z.number();
export const zPositiveNumber = z.number().positive();
export const zNonNegativeNumber = z.number().min(0);
export const zNullableNumber = z.number().nullable();

// ID validators
export const zId = z.coerce.number().int().positive();
export const zNullableId = z.coerce.number().int().positive().nullable();

// Boolean validators
export const zBoolean = z.boolean();
export const zBit = z.coerce.number().int().min(0).max(1);

// Date validators
export const zDate = z.coerce.date();
export const zDateString = z.string().datetime();
export const zNullableDate = z.coerce.date().nullable();

// Array validators
export const zArray = <T extends z.ZodTypeAny>(schema: T) => z.array(schema);
export const zNonEmptyArray = <T extends z.ZodTypeAny>(schema: T) => z.array(schema).min(1);

// Email validator
export const zEmail = z.string().email();
export const zNullableEmail = z.string().email().nullable();

// URL validator
export const zUrl = z.string().url();
export const zNullableUrl = z.string().url().nullable();

// Pagination validators
export const zPaginationQuery = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});

// Common parameter validators
export const zIdParam = z.object({
  id: zId,
});
