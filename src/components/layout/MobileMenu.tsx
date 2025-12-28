'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, ChevronRight, ShoppingBag, User, Heart, Search } from 'lucide-react'
import { Sheet, SheetContent } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { NAV_ITEMS } from '@/lib/constants/navigation'
import { client, categoriesQuery } from '@/lib/sanity'
import { Category } from '@/types/product'
import { useCart } from '@/lib/hooks/useCart'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const { itemCount } = useCart()

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await client.fetch(categoriesQuery)
        setCategories(data)
      } catch (error) {
        console.error('Failed to fetch categories:', error)
      }
    }
    fetchCategories()
  }, [])

  const handleBack = () => {
    setActiveCategory(null)
  }

  const menuVariants = {
    closed: {
      x: '-100%',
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

  const contentVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Menu Panel */}
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed left-0 top-0 z-50 h-full w-80 bg-background shadow-xl"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b p-4">
                <h2 className="text-lg font-semibold">Menu</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Navigation Content */}
              <div className="flex-1 overflow-y-auto p-4">
                <AnimatePresence mode="wait">
                  {!activeCategory ? (
                    <motion.div
                      key="main-menu"
                      variants={contentVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="space-y-1"
                    >
                      {/* User Actions */}
                      <div className="mb-6 grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          className="flex-col h-auto py-3"
                          asChild
                        >
                          <Link href="/account">
                            <User className="mb-1 h-5 w-5" />
                            <span className="text-xs">Account</span>
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-col h-auto py-3"
                          asChild
                        >
                          <Link href="/wishlist">
                            <Heart className="mb-1 h-5 w-5" />
                            <span className="text-xs">Wishlist</span>
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-col h-auto py-3 relative"
                          asChild
                        >
                          <Link href="/cart">
                            <ShoppingBag className="mb-1 h-5 w-5" />
                            <span className="text-xs">Cart</span>
                            {itemCount > 0 && (
                              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                {itemCount}
                              </span>
                            )}
                          </Link>
                        </Button>
                      </div>

                      {/* Main Navigation */}
                      {NAV_ITEMS.map((item) => (
                        <div key={item.label}>
                          {item.subItems ? (
                            <button
                              onClick={() => item.label === 'Shop' && setActiveCategory('shop')}
                              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left hover:bg-accent"
                            >
                              <span className="font-medium">{item.label}</span>
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          ) : (
                            <Link
                              href={item.href!}
                              onClick={onClose}
                              className="flex items-center justify-between rounded-lg px-4 py-3 hover:bg-accent"
                            >
                              <span className="font-medium">{item.label}</span>
                            </Link>
                          )}
                        </div>
                      ))}

                      {/* Seasonal Collection */}
                      <div className="mt-6">
                        <Link
                          href="/collections/summer-2024"
                          onClick={onClose}
                          className="block w-full rounded-lg bg-linear-to-r from-pink-500 to-orange-500 px-4 py-3 text-center font-semibold text-white"
                        >
                          SUMMER '24 COLLECTION
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="category-menu"
                      variants={contentVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      {/* Category Header */}
                      <div className="mb-6 flex items-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={handleBack}
                          className="mr-2"
                        >
                          <ChevronRight className="h-5 w-5 rotate-180" />
                        </Button>
                        <h3 className="text-lg font-semibold">Shop Categories</h3>
                      </div>

                      {/* Categories List */}
                      <div className="space-y-1">
                        {categories.map((category) => (
                          <Link
                            key={category._id}
                            href={`/products/category/${category.slug.current}`}
                            onClick={onClose}
                            className="flex items-center justify-between rounded-lg px-4 py-3 hover:bg-accent"
                          >
                            <span>{category.title}</span>
                            <span className="text-sm text-muted-foreground">
                              ({category.productCount})
                            </span>
                          </Link>
                        ))}
                        <div className="my-2 border-t" />
                        <Link
                          href="/products"
                          onClick={onClose}
                          className="flex items-center justify-between rounded-lg px-4 py-3 font-medium hover:bg-accent"
                        >
                          <span>View All Products</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Links */}
              <div className="border-t p-4">
                <div className="space-y-2 text-sm">
                  <Link
                    href="/help"
                    onClick={onClose}
                    className="block py-2 text-muted-foreground hover:text-foreground"
                  >
                    Help Center
                  </Link>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="block py-2 text-muted-foreground hover:text-foreground"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/size-guide"
                    onClick={onClose}
                    className="block py-2 text-muted-foreground hover:text-foreground"
                  >
                    Size Guide
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}