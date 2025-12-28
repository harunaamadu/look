'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Tag, Shield, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/lib/hooks/useCart'

interface CartSummaryProps {
  onCheckout?: () => void
  isLoading?: boolean
  className?: string
}

export function CartSummary({ onCheckout, isLoading, className }: CartSummaryProps) {
  const { totalPrice, itemCount } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [isApplyingPromo, setIsApplyingPromo] = useState(false)

  const subtotal = totalPrice
  const shipping = totalPrice > 100 ? 0 : 9.99
  const tax = totalPrice * 0.08
  const total = subtotal + shipping + tax

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return
    setIsApplyingPromo(true)
    // Simulate API call
    setTimeout(() => {
      setIsApplyingPromo(false)
      setPromoCode('')
      // In real app, you would update cart total here
    }, 1000)
  }

  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border bg-card p-6"
      >
        <h3 className="mb-6 text-lg font-semibold">Order Summary</h3>

        {/* Order Details */}
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-medium">
              {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>

          <Separator />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {/* Promo Code */}
          <div className="pt-4">
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code"
                className="w-full rounded-lg border bg-background pl-10 pr-24 py-2 text-sm"
              />
              <Button
                onClick={handleApplyPromo}
                disabled={isApplyingPromo || !promoCode.trim()}
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                {isApplyingPromo ? 'Applying...' : 'Apply'}
              </Button>
            </div>
          </div>

          {/* Checkout Button */}
          <Button
            onClick={onCheckout}
            disabled={isLoading || itemCount === 0}
            size="lg"
            className="mt-6 w-full"
          >
            {isLoading ? 'Processing...' : 'Proceed to Checkout'}
          </Button>

          {/* Trust Badges */}
          <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="flex flex-col items-center text-center">
              <Shield className="mb-2 h-6 w-6 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Secure Payment
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Truck className="mb-2 h-6 w-6 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Fast Delivery
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Check className="mb-2 h-6 w-6 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                30-Day Returns
              </span>
            </div>
          </div>

          {/* Estimated Delivery */}
          <div className="mt-4 rounded-lg bg-primary/5 p-3 text-center">
            <p className="text-sm">
              <span className="font-medium">Estimated delivery:</span>{' '}
              <span className="text-muted-foreground">3-5 business days</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}