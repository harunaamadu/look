'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X, Heart, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CartItem as CartItemType } from '@/types/product'
import { urlFor } from '@/lib/sanity'
import { toast } from 'sonner'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
  isCompact?: boolean
}

export function CartItem({ item, onUpdateQuantity, onRemove, isCompact = false }: CartItemProps) {
  const [isAddingToWishlist, setIsAddingToWishlist] = useState(false)
  const price = item.product.discountPrice || item.product.price
  const total = price * item.quantity

  const handleAddToWishlist = async () => {
    setIsAddingToWishlist(true)
    try {
      // In a real app, this would call an API to add to wishlist
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Added to wishlist')
      onRemove() // Remove from cart after adding to wishlist
    } catch (error) {
      toast.error('Failed to add to wishlist')
    } finally {
      setIsAddingToWishlist(false)
    }
  }

  if (isCompact) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="flex items-center gap-3 border-b py-4 last:border-0"
      >
        {/* Product Image */}
        <Link 
          href={`/products/${item.product.slug}`}
          className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted"
        >
          {item.product.images[0] && (
            <Image
              src={urlFor(item.product.images[0]).width(100).height(100).url()}
              alt={item.product.title}
              fill
              className="object-cover"
              sizes="64px"
            />
          )}
        </Link>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <Link 
                href={`/products/${item.product.slug}`}
                className="font-medium hover:text-primary line-clamp-1"
              >
                {item.product.title}
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.selectedColor.name} • {item.selectedSize.size}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRemove}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-2 flex items-center justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onUpdateQuantity(item.quantity - 1)}
                className="h-7 w-7 rounded-none"
                disabled={item.quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center text-sm font-medium">
                {item.quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onUpdateQuantity(item.quantity + 1)}
                className="h-7 w-7 rounded-none"
                disabled={item.quantity >= item.product.stock}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="font-medium">${total.toFixed(2)}</p>
              {item.product.discountPrice && (
                <p className="text-xs text-muted-foreground line-through">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="rounded-lg border bg-card p-4"
    >
      <div className="flex gap-4">
        {/* Product Image */}
        <Link 
          href={`/products/${item.product.slug}`}
          className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted"
        >
          {item.product.images[0] && (
            <Image
              src={urlFor(item.product.images[0]).width(200).height(200).url()}
              alt={item.product.title}
              fill
              className="object-cover"
              sizes="96px"
            />
          )}
          {item.product.discountPrice && (
            <div className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
              SALE
            </div>
          )}
        </Link>

        {/* Product Details */}
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col sm:flex-row sm:items-start">
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <Link 
                    href={`/products/${item.product.slug}`}
                    className="text-lg font-medium hover:text-primary"
                  >
                    {item.product.title}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.product.category}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold">${total.toFixed(2)}</p>
                  {item.product.discountPrice && (
                    <p className="text-sm text-muted-foreground line-through">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  )}
                </div>
              </div>

              {/* Color & Size */}
              <div className="mt-4 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Color:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 rounded-full border"
                      style={{ backgroundColor: item.selectedColor.hex }}
                    />
                    <span className="text-sm">{item.selectedColor.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Size:</span>
                  <span className="text-sm">{item.selectedSize.size}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            {/* Quantity Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onUpdateQuantity(item.quantity - 1)}
                  className="h-9 w-9 rounded-none"
                  disabled={item.quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center font-medium">
                  {item.quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onUpdateQuantity(item.quantity + 1)}
                  className="h-9 w-9 rounded-none"
                  disabled={item.quantity >= item.product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Save for Later */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAddToWishlist}
                disabled={isAddingToWishlist}
                className="text-sm"
              >
                <Heart className="mr-2 h-4 w-4" />
                Save for later
              </Button>
            </div>

            {/* Remove Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemove}
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </Button>
          </div>

          {/* Stock Status */}
          {item.product.stock < 10 && (
            <div className="mt-2">
              <p className="text-sm text-amber-600">
                Only {item.product.stock} left in stock
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}