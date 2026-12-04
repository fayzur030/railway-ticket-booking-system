import type { HttpError } from '../types/index.js'

export interface TrainSearchQuery {
  from: string
  to: string
  date: string
}

/** Validates public search query parameters. */
export function validateTrainSearch(query: Record<string, unknown>): TrainSearchQuery {
  const from = String(query.from ?? '').trim()
  const to = String(query.to ?? '').trim()
  const date = String(query.date ?? '').trim()
  const errors: string[] = []

  if (!from) errors.push('from is required')
  if (!to) errors.push('to is required')
  if (from && to && from.toLowerCase() === to.toLowerCase()) {
    errors.push('from and to must be different')
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.push('date must use YYYY-MM-DD')
  } else if (Number.isNaN(new Date(`${date}T00:00:00Z`).getTime())) {
    errors.push('date is not valid')
  } else if (date < new Date().toISOString().slice(0, 10)) {
    errors.push('date cannot be in the past')
  }

  if (errors.length > 0) {
    const error = new Error(errors.join('; ')) as HttpError
    error.statusCode = 400
    error.code = 'INVALID_SEARCH'
    throw error
  }

  return { from, to, date }
}
