'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { toast } from "sonner"
import { CartItem, Product, ProductColor, ProductSize } from '@/types/product'

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, color: ProductColor, size: ProductSize) => void
  removeItem: (productId: string, color: string, size: string) => void
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  totalPrice: number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, color, size) => {
        const items = get().items
        const existingItem = items.find(
          item =>
            item.product._id === product._id &&
            item.selectedColor.name === color.name &&
            item.selectedSize.size === size.size
        )

        if (existingItem) {
          set({
            items: items.map(item =>
              item === existingItem
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
          toast.success('Item quantity updated')
        } else {
          set({
            items: [
              ...items,
              { product, quantity: 1, selectedColor: color, selectedSize: size },
            ],
          })
          toast.success('Item added to cart')
        }
      },

      removeItem: (productId, color, size) => {
        set({
          items: get().items.filter(
            item =>
              !(
                item.product._id === productId &&
                item.selectedColor.name === color &&
                item.selectedSize.size === size
              )
          ),
        })
        toast.success('Item removed from cart')
      },

      updateQuantity: (productId, color, size, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId, color, size)
          return
        }

        set({
          items: get().items.map(item =>
            item.product._id === productId &&
            item.selectedColor.name === color &&
            item.selectedSize.size === size
              ? { ...item, quantity }
              : item
          ),
        })
      },

      clearCart: () => {
        set({ items: [] })
        toast.success('Cart cleared')
      },

      get itemCount() {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      get totalPrice() {
        return get().items.reduce((total, item) => {
          const price = item.product.discountPrice || item.product.price
          return total + price * item.quantity
        }, 0)
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
