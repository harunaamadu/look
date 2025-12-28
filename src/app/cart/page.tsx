// src/app/cart/page.tsx
'use client'

import { CartActions } from '@/components/layout/cart/CartActions'
import { CartSummary } from '@/components/layout/cart/CartSummary'
import { EmptyCart } from '@/components/layout/cart/EmptyCart'
import { CartItem } from '@/components/layout/CartItem'
import { useCart } from '@/lib/hooks/useCart'

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return <EmptyCart />
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Your Cart</h1>
      
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItem
                key={`${item.product._id}-${item.selectedColor.name}-${item.selectedSize.size}`}
                item={item}
                onUpdateQuantity={(quantity) =>
                  updateQuantity(
                    item.product._id,
                    item.selectedColor.name,
                    item.selectedSize.size,
                    quantity
                  )
                }
                onRemove={() =>
                  removeItem(
                    item.product._id,
                    item.selectedColor.name,
                    item.selectedSize.size
                  )
                }
              />
            ))}
          </div>
          
          <CartActions
            onClearCart={clearCart}
            className="mt-8"
          />
        </div>

        {/* Order Summary */}
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  )
}