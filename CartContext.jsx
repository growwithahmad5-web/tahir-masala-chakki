import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const KEY = 'tahir-masala-cart'
const CartContext = createContext(null)

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

function reducer(items, a) {
  switch (a.type) {
    case 'add': {
      const found = items.find((i) => i.id === a.id)
      return found
        ? items.map((i) => (i.id === a.id ? { ...i, qty: i.qty + a.qty } : i))
        : [...items, { id: a.id, qty: a.qty }]
    }
    case 'set':
      return items.map((i) => (i.id === a.id ? { ...i, qty: Math.max(1, a.qty) } : i))
    case 'remove':
      return items.filter((i) => i.id !== a.id)
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items])
  const value = useMemo(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    add: (id, qty = 1) => dispatch({ type: 'add', id, qty }),
    setQty: (id, qty) => dispatch({ type: 'set', id, qty }),
    remove: (id) => dispatch({ type: 'remove', id }),
    clear: () => dispatch({ type: 'clear' }),
  }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
