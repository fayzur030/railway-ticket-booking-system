/**
 * Basic error handling middleware (typed).
 * - 404 for unknown routes
 * - Central error handler: logs server-side, returns a safe JSON error (NFR-051:
 *   never expose stack traces or secrets to clients).
 * Error envelope matches docs/planning/06-api-architecture.md §7.
 */
import type { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
import type { HttpError } from '../types/index.js';

/** 404 handler for unknown routes. */
export function notFound(req: Request, res: Response, _next: NextFunction): void {
  res.status(404).json({
    success: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    },
  });
}

/**
 * Central error handler (Express detects it by its 4-arg signature).
 */
export const errorHandler: ErrorRequestHandler = (
  err: HttpError,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Log full details server-side only
  console.error('[error]', {
    message: err.message,
    stack: err.stack,
    path: `${req.method} ${req.originalUrl}`,
  });

  const status: number = err.statusCode || err.status || 500;

  res.status(status).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message:
        status === 500 ? 'Something went wrong. Please try again.' : err.message,
    },
  });
};
