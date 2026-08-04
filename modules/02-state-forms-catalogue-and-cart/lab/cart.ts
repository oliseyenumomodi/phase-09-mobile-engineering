export type CartLine = {
  itemId: string
  restaurantId: string
  name: string
  unitPriceMinor: number
  quantity: number
}

export function addLine(lines: readonly CartLine[], next: Omit<CartLine, 'quantity'>): CartLine[] {
  if (lines.some((line) => line.restaurantId !== next.restaurantId)) {
    throw new Error('A cart can contain items from only one restaurant.')
  }
  const existing = lines.find((line) => line.itemId === next.itemId)
  return existing
    ? lines.map((line) => line.itemId === next.itemId ? { ...line, quantity: line.quantity + 1 } : line)
    : [...lines, { ...next, quantity: 1 }]
}
