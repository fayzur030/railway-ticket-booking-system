import type { Payment } from './payment.model.js'
import { paymentsCollection } from './payment.model.js'

const loadPayments = async (): Promise<Payment[]> => {
  const payments = await paymentsCollection.find().toArray()
  return payments
}
export default {
  loadPayments,
}
