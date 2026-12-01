import type { ObjectId } from 'mongodb'
import { db } from '../../config/db.js'

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'cancelled'
  | 'refunded'

export type RefundStatus = 'not_refunded' | 'pending' | 'refunded' | 'failed'

export interface Payment {
  _id?: ObjectId

  bookingId: ObjectId
  userId: ObjectId
  pnr: string

  stripeSessionId: string
  stripePaymentIntentId?: string

  amount: number
  currency: 'BDT'

  paymentMethod: 'stripe'

  status: PaymentStatus
  refundStatus: RefundStatus

  paidAt: Date | null
  refundedAt: Date | null

  createdAt: Date
  updatedAt: Date
}

export const paymentsCollection = db.collection<Payment>('payments')
