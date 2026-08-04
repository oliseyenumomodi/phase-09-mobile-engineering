import { createContext, useContext, useMemo, useReducer } from 'react'
import { addItem, setQuantity, type CartLine, type MenuItem } from '../domain/cart'

type State = { lines: CartLine[] }
type Action =
  | { type: 'add'; restaurantId: string; item: MenuItem }
  | { type: 'quantity'; itemId: string; quantity: number }
  | { type: 'clear' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { lines: addItem(state.lines, action.restaurantId, action.item) }
    case 'quantity':
      return { lines: setQuantity(state.lines, action.itemId, action.quantity) }
    case 'clear':
      return { lines: [] }
  }
}

const CartContext = createContext<{
  lines: CartLine[]
  dispatch: React.Dispatch<Action>
} | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] })
  const value = useMemo(() => ({ lines: state.lines, dispatch }), [state.lines])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used within CartProvider')
  return value
}
