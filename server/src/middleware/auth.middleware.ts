/**
 * Auth middleware for protected admin/operator endpoints.
 * Accepts either a JWT Bearer token (signed with JWT_SECRET) or the existing
 * Better Auth session cookie. The role always comes from a trusted server-side
 * source — never from the request body.
 */
import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { ObjectId } from 'mongodb'
import { db } from '../config/db.js'
import type { AuthUser, HttpError, UserRole } from '../types/index.js'

function fail(statusCode: number, code: string, message: string): never {
  const error = new Error(message) as HttpError
  error.statusCode = statusCode
  error.code = code
  throw error
}

function cookieValue(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined
  const entry = header
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : undefined
}

function toRole(value: unknown): UserRole | null {
  return value === 'admin' || value === 'operator' || value === 'passenger'
    ? value
    : null
}

async function userFromJwt(token: string): Promise<AuthUser> {
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {
      sub?: string
      id?: string
      email?: string
      role?: string
    }
    const role = toRole(payload.role)
    if (!role) fail(401, 'INVALID_TOKEN', 'Your session is not valid.')
    return {
      id: String(payload.sub ?? payload.id ?? ''),
      email: String(payload.email ?? ''),
      role,
    }
  } catch (error) {
    if (error instanceof Error && 'statusCode' in error) throw error
    fail(401, 'INVALID_TOKEN', 'Your session is not valid.')
  }
}

async function userFromBetterAuthSession(header: string | undefined): Promise<AuthUser> {
  const raw = cookieValue(header, 'better-auth.session_token')
  if (!raw) fail(401, 'UNAUTHORIZED', 'Please sign in to continue.')

  // Better Auth stores "<token>.<signature>"; the first part is the session token.
  const token = raw.split('.')[0]
  const session = await db.collection('session').findOne({ token } as never)
  if (!session) fail(401, 'UNAUTHORIZED', 'Your session has expired. Please sign in again.')

  const userId = session.userId as string
  let user = await db.collection('user').findOne({ _id: userId as never })
  if (!user && ObjectId.isValid(userId)) {
    user = await db.collection('user').findOne({ _id: new ObjectId(userId) as never })
  }
  if (!user) fail(401, 'UNAUTHORIZED', 'Your account could not be found.')

  const role = toRole((user as { role?: string }).role)
  if (!role) fail(401, 'UNAUTHORIZED', 'Your session is not valid.')
  return {
    id: userId,
    email: String((user as { email?: string }).email ?? ''),
    role,
  }
}

async function resolveUser(req: Request): Promise<AuthUser> {
  const header = req.headers.authorization
  if (header?.startsWith('Bearer ')) {
    return userFromJwt(header.slice(7).trim())
  }
  return userFromBetterAuthSession(req.headers.cookie)
}

/** Attaches req.user when a valid session/JWT is present. */
export const requireAuth = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    req.user = await resolveUser(req)
    next()
  } catch (error) {
    next(error)
  }
}

/** Only Admin and Operator roles may add/manage trains. */
export const requireTrainManager = (req: Request, _res: Response, next: NextFunction) => {
  try {
    if (!req.user) fail(401, 'UNAUTHORIZED', 'Please sign in to continue.')
    if (req.user.role !== 'admin' && req.user.role !== 'operator') {
      fail(403, 'FORBIDDEN', 'Only admins and operators can manage trains.')
    }
    next()
  } catch (error) {
    next(error)
  }
}
