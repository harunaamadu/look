'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, ShoppingBag, RotateCcw } from 'lucide-react'
import Link from 'next/link'

interface CartActionsProps {
  onContinueShopping?: () => void
  onClearCart?: () => void
  className?: string
}

export function CartActions({ onContinueShopping, onClearCart, className }: CartActionsProps) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <Button
        variant="outline"
        size="lg"
        onClick={onContinueShopping}
        className="flex-1"
        asChild
      >
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Continue Shopping
        </Link>
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        onClick={onClearCart}
        className="flex-1"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Clear Cart
      </Button>
      
      <Button
        variant="default"
        size="lg"
        className="flex-1"
        asChild
      >
        <Link href="/collections">
          <ShoppingBag className="mr-2 h-4 w-4" />
          Shop Collections
        </Link>
      </Button>
    </div>
  )
}