'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBag, ArrowRight, Tag, Truck, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyCartProps {
  onClose?: () => void
}

export function EmptyCart({ onClose }: EmptyCartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center p-8 text-center"
    >
      {/* Icon Animation */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-primary/10" />
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <ShoppingBag className="relative h-16 w-16 text-muted-foreground" />
        </motion.div>
      </div>

      {/* Title & Description */}
      <h3 className="mb-2 text-xl font-semibold">Your cart is empty</h3>
      <p className="mb-8 max-w-sm text-muted-foreground">
        Looks like you haven't added any items to your cart yet. Start shopping to discover our curated collection.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          asChild
          onClick={onClose}
          className="group"
        >
          <Link href="/products">
            Start Shopping
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <Button
          variant="outline"
          size="lg"
          asChild
          onClick={onClose}
        >
          <Link href="/collections/new-arrivals">
            New Arrivals
          </Link>
        </Button>
      </div>

      {/* Features */}
      <div className="mt-12 grid w-full max-w-md gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border p-4"
        >
          <div className="mb-2 flex justify-center">
            <Truck className="h-6 w-6 text-primary" />
          </div>
          <h4 className="mb-1 text-sm font-semibold">Free Shipping</h4>
          <p className="text-xs text-muted-foreground">
            On orders over $100
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border p-4"
        >
          <div className="mb-2 flex justify-center">
            <RefreshCw className="h-6 w-6 text-primary" />
          </div>
          <h4 className="mb-1 text-sm font-semibold">Easy Returns</h4>
          <p className="text-xs text-muted-foreground">
            30-day return policy
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border p-4"
        >
          <div className="mb-2 flex justify-center">
            <Tag className="h-6 w-6 text-primary" />
          </div>
          <h4 className="mb-1 text-sm font-semibold">Best Price</h4>
          <p className="text-xs text-muted-foreground">
            Price match guarantee
          </p>
        </motion.div>
      </div>

      {/* Continue Shopping Suggestions */}
      <div className="mt-12 w-full max-w-lg">
        <h4 className="mb-4 text-center text-sm font-semibold text-muted-foreground">
          You might also like
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'Summer Essentials', href: '/collections/summer' },
            { name: 'Best Sellers', href: '/products?sort=popular' },
            { name: 'Premium Collection', href: '/collections/premium' },
            { name: 'Sale Items', href: '/products?onSale=true' },
          ].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="block rounded-lg border p-3 text-center text-sm transition-colors hover:border-primary hover:bg-accent"
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}