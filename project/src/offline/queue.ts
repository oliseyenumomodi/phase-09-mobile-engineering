export type QueuedOrder = {
  clientRequestId: string
  restaurantId: string
  totalMinor: number
  attempts: number
  state: 'queued' | 'syncing' | 'completed' | 'attention'
}

export function fingerprint(order: Omit<QueuedOrder, 'attempts' | 'state'>): string {
  return `${order.clientRequestId}:${order.restaurantId}:${order.totalMinor}`
}

export function shouldRetry(status: number | null): boolean {
  return status === null || status === 408 || status === 429 || status >= 500
}

export function afterFailure(order: QueuedOrder, status: number | null): QueuedOrder {
  if (!shouldRetry(status)) return { ...order, state: 'attention' }
  const attempts = order.attempts + 1
  return {
    ...order,
    attempts,
    state: attempts >= 5 ? 'attention' : 'queued',
  }
}
