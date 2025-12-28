 'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/lib/hooks/useCart'
import { CartItem } from './CartItem'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'
import toast from 'react-hot-toast'
import { EmptyCart } from './cart/EmptyCart'

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, totalPrice, itemCount, updateQuantity, removeItem, clearCart } = useCart()
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false)

  const handleCheckout = async () => {
    setIsCheckoutLoading(true)
    try {
      // In a real app, this would redirect to Stripe checkout
      toast.success('Proceeding to checkout...')
      // Redirect logic would go here
    } catch (error) {
      toast.error('Checkout failed. Please try again.')
    } finally {
      setIsCheckoutLoading(false)
    }
  }

  const sidebarVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
  }

  const overlayVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div
            variants={sidebarVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b p-6">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="h-6 w-6" />
                <h2 className="text-xl font-semibold">Your Cart</h2>
                <span className="rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {items.length === 0 ? (
                    <EmptyCart onClose={onClose} />
                  ) : (
                    <div className="space-y-6">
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
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Footer - Summary & Actions */}
            {items.length > 0 && (
              <div className="border-t p-6">
                {/* Summary */}
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                      {totalPrice > 100 ? 'FREE' : '$9.99'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">
                      ${(totalPrice * 0.08).toFixed(2)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>
                      ${(totalPrice + (totalPrice > 100 ? 0 : 9.99) + totalPrice * 0.08).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 space-y-3">
                  <Button
                    onClick={handleCheckout}
                    disabled={isCheckoutLoading}
                    className="w-full"
                    size="lg"
                  >
                    {isCheckoutLoading ? 'Processing...' : 'Proceed to Checkout'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        clearCart()
                        toast.success('Cart cleared')
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Clear Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      asChild
                    >
                      <Link href="/cart" onClick={onClose}>
                        View Full Cart
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="w-full rounded-lg border bg-background px-4 py-2 pr-20 text-sm"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                    >
                      Apply
                    </Button>
                  </div>
                </div>

                {/* Security Info */}
                <div className="mt-6 text-center text-xs text-muted-foreground">
                  <p>Secure checkout powered by Stripe</p>
                  <p className="mt-1">Free returns • 30-day guarantee</p>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}