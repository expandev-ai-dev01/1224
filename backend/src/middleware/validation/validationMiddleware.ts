import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';
import { AppError } from '@/utils/errors';

/**
 * @summary
 * Creates a validation middleware for request body using Zod schema
 *
 * @function validateBody
 * @module middleware/validation
 *
 * @param {ZodSchema} schema - Zod validation schema
 *
 * @returns {Function} Express middleware function
 *
 * @throws {AppError} When validation fails
 *
 * @example
 * router.post('/items', validateBody(itemSchema), controller.create);
 */
export function validateBody(schema: ZodSchema) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        next(new AppError('VALIDATION_ERROR', 'Request validation failed', 400, error.errors));
      } else {
        next(error);
      }
    }
  };
}

/**
 * @summary
 * Creates a validation middleware for request params using Zod schema
 *
 * @function validateParams
 * @module middleware/validation
 *
 * @param {ZodSchema} schema - Zod validation schema
 *
 * @returns {Function} Express middleware function
 *
 * @throws {AppError} When validation fails
 *
 * @example
 * router.get('/items/:id', validateParams(idSchema), controller.get);
 */
export function validateParams(schema: ZodSchema) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.params = await schema.parseAsync(req.params);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        next(new AppError('VALIDATION_ERROR', 'Parameter validation failed', 400, error.errors));
      } else {
        next(error);
      }
    }
  };
}

/**
 * @summary
 * Creates a validation middleware for query parameters using Zod schema
 *
 * @function validateQuery
 * @module middleware/validation
 *
 * @param {ZodSchema} schema - Zod validation schema
 *
 * @returns {Function} Express middleware function
 *
 * @throws {AppError} When validation fails
 *
 * @example
 * router.get('/items', validateQuery(querySchema), controller.list);
 */
export function validateQuery(schema: ZodSchema) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.query = await schema.parseAsync(req.query);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        next(new AppError('VALIDATION_ERROR', 'Query validation failed', 400, error.errors));
      } else {
        next(error);
      }
    }
  };
}
