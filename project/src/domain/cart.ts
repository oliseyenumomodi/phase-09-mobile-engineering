export type MenuItem = {
  id: string
  name: string
  priceMinor: number
}

export type CartLine = {
  restaurantId: string
  item: MenuItem
  quantity: number
}

export function addItem(
  lines: readonly CartLine[],
  restaurantId: string,
  item: MenuItem,
): CartLine[] {
  if (lines.some((line) => line.restaurantId !== restaurantId)) {
    throw new Error('Complete or clear the current restaurant order first.')
  }

  const existing = lines.find((line) => line.item.id === item.id)
  if (!existing) return [...lines, { restaurantId, item, quantity: 1 }]

  return lines.map((line) =>
    line.item.id === item.id
      ? { ...line, quantity: line.quantity + 1 }
      : line
  )
}

export function setQuantity(
  lines: readonly CartLine[],
  itemId: string,
  quantity: number,
): CartLine[] {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error('Quantity must be a non-negative integer.')
  }
  return lines
    .map((line) => line.item.id === itemId ? { ...line, quantity } : line)
    .filter((line) => line.quantity > 0)
}

export function calculateTotals(lines: readonly CartLine[], deliveryMinor: number) {
  const subtotalMinor = lines.reduce(
    (total, line) => total + line.item.priceMinor * line.quantity,
    0,
  )
  const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
  return {
    itemCount,
    subtotalMinor,
    deliveryMinor: lines.length === 0 ? 0 : deliveryMinor,
    totalMinor: subtotalMinor + (lines.length === 0 ? 0 : deliveryMinor),
  }
}
