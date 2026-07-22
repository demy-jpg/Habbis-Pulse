import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "habbispulse.cart";

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
}

// Each cart item is keyed by `${eventId}:${tierId}` so the same tier on the
// same event accumulates quantity instead of duplicating rows.
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TICKET": {
      const { event, tier, quantity } = action.payload;
      const key = `${event.id}:${tier.id}`;
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            key,
            eventId: event.id,
            eventTitle: event.title,
            eventDate: event.date,
            eventVenue: event.venue,
            tierId: tier.id,
            tierName: tier.name,
            price: tier.price,
            quantity,
          },
        ],
      };
    }
    case "UPDATE_QUANTITY": {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.key !== key) };
      }
      return {
        items: state.items.map((i) => (i.key === key ? { ...i, quantity } : i)),
      };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.key !== action.payload.key) };
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => {
    const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = state.items.reduce((sum, i) => sum + i.quantity * i.price, 0);

    return {
      items: state.items,
      itemCount,
      subtotal,
      addTicket: (event, tier, quantity) =>
        dispatch({ type: "ADD_TICKET", payload: { event, tier, quantity } }),
      updateQuantity: (key, quantity) =>
        dispatch({ type: "UPDATE_QUANTITY", payload: { key, quantity } }),
      removeItem: (key) => dispatch({ type: "REMOVE_ITEM", payload: { key } }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
