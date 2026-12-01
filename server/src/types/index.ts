/**
 * Shared TypeScript types for the backend.
 * - Role & auth types (confirmed roles: Passenger, Operator, Admin)
 * - Error type used by the error-handling middleware
 * - Express Request augmentation (typed `req.user` for the JWT auth phase)
 */

/** Confirmed application roles (Q2 of the approved requirements). */
export type UserRole = 'passenger' | 'operator' | 'admin';

/** Shape of the authenticated user attached to a request after JWT verification. */
export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

/** HTTP error with optional status/code (used by the centralized error handler). */
export interface HttpError extends Error {
  statusCode?: number;
  status?: number;
  code?: string;
}

declare global {
  namespace Express {
    interface Request {
      /** Set by the auth middleware once a valid JWT is verified. */
      user?: AuthUser;
    }
  }
}
