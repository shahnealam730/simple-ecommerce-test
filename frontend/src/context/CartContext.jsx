
import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext()

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { id } = action.item
      const qty = state.items[id]?.qty || 0
      return {
        ...state,
        items: { 
          ...state.items, 
          [id]: { item: action.item, qty: qty + 1 } 
        }
      }
    }
    case 'SET_QTY': {
      const { id, qty } = action
      if (qty <= 0) {
        const clone = { ...state.items }
        delete clone[id]
        return { ...state, items: clone }
      }
      return {
        ...state,
        items: {
          ...state.items,
          [id]: { item: state.items[id].item, qty }
        }
      }
    }
    case 'CLEAR':
      return { items: {} }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: {} })
  const addToCart = (item) => dispatch({ type: 'ADD', item })
  const setQty = (id, qty) => dispatch({ type: 'SET_QTY', id, qty })
  const clear = () => dispatch({ type: 'CLEAR' })

  const { totalQty, totalPrice, list } = useMemo(() => {
    const entries = Object.values(state.items)
    const totalQty = entries.reduce((s, e) => s + e.qty, 0)
    const totalPrice = entries.reduce((s, e) => s + e.qty * e.item.price, 0)
    const list = entries.map(({ item, qty }) => ({ ...item, qty }))
    return { totalQty, totalPrice, list }
  }, [state.items])

  const value = { addToCart, setQty, clear, totalQty, totalPrice, list }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
