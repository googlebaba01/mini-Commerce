import { CartContext, useCartState } from "@/hooks/useCart"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cartState = useCartState()

  return (
    <CartContext.Provider value={cartState}>
      {children}
    </CartContext.Provider>
  )
}