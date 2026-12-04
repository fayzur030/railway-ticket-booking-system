import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { MongoClient } from 'mongodb'

/**
 * Better Auth server instance — uses the existing MongoDB Atlas database.
 * MONGODB_URI is already configured in the project environment.
 * New users always get the role "passenger"; the register form cannot set it.
 */
const mongoClient = new MongoClient(process.env.MONGODB_URI as string)
const db = mongoClient.db('railway-ticket-booking-system')

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),
  secret:
    process.env.BETTER_AUTH_SECRET ??
    'dev-only-secret-change-me-1234567890123456',
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
  // Local dev ports used when the app runs outside port 3000.
  trustedOrigins: [
    'http://localhost:3000',
    'http://localhost:3200',
    'http://localhost:3300',
    'http://localhost:3400',
    'http://localhost:3500',
  ],
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'passenger',
        input: false, // server-owned: users cannot choose their role
      },
      phone: {
        type: 'string',
        required: false,
      },
    },
  },
  // Must be last — lets Server Actions set Better Auth cookies.
  plugins: [nextCookies()],
})
