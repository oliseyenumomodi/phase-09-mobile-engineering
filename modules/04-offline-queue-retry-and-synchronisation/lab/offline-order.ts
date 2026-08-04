export type PendingOrder = {
  clientRequestId: string
  createdAt: string
  attempts: number
  state: 'queued' | 'syncing' | 'attention'
}

export function shouldRetry(status: number | null): boolean {
  return status === null || status === 408 || status === 429 || status >= 500
}

export function nextAttempt(order: PendingOrder): PendingOrder {
  const attempts = order.attempts + 1
  return {
    ...order,
    attempts,
    state: attempts >= 5 ? 'attention' : 'queued',
  }
}
