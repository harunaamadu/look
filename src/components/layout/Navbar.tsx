'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from '@/lib/constants/navigation'
import { client, categoriesQuery } from '@/lib/sanity'
import { Category } from '@/types/product'

interface NavbarProps {
  categories?: Category[]
}

export function Navbar({ categories }: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [fetchedCategories, setFetchedCategories] = useState<Category[]>(categories || [])

  // Fetch categories if not provided via props
  useEffect(() => {
    if (!categories) {
      const fetchCategories = async () => {
        try {
          const data = await client.fetch(categoriesQuery)
          setFetchedCategories(data)
        } catch (error) {
          console.error('Failed to fetch categories:', error)
        }
      }
      fetchCategories()
    }
  }, [categories])

  return (
    <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
      {NAV_ITEMS.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => item.subItems && setActiveDropdown(item.label)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          {item.href ? (
            <Link
              href={item.href}
              className={cn(
                'flex items-center text-sm font-medium transition-colors hover:text-primary',
                'text-muted-foreground'
              )}
            >
              {item.label}
            </Link>
          ) : (
            <button
              className={cn(
                'flex items-center text-sm font-medium transition-colors hover:text-primary',
                'text-muted-foreground'
              )}
            >
              {item.label}
              {item.subItems && (
                <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200" />
              )}
            </button>
          )}

          {/* Dropdown Menu */}
          {item.subItems && activeDropdown === item.label && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full z-50 mt-2 w-56 rounded-lg border bg-popover p-2 shadow-lg"
            >
              {item.label === 'Shop' ? (
                // Shop Categories Dropdown
                <div className="space-y-1">
                  {fetchedCategories.map((category) => (
                    <Link
                      key={category._id}
                      href={`/products/category/${category.slug.current}`}
                      className="flex items-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="flex-1">{category.title}</span>
                      <span className="text-xs text-muted-foreground">
                        ({category.productCount})
                      </span>
                    </Link>
                  ))}
                  <div className="my-2 border-t" />
                  <Link
                    href="/products"
                    className="flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setActiveDropdown(null)}
                  >
                    View All Products
                  </Link>
                </div>
              ) : (
                // Other Dropdowns
                <div className="space-y-1">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.label}
                      href={subItem.href}
                      className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      ))}

      {/* Seasonal Collection Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="relative"
      >
        <Link
          href="/collections/summer-2024"
          className="group relative overflow-hidden rounded-full bg-linear-to-r from-pink-500 to-orange-500 px-4 py-1.5 text-xs font-semibold text-white"
        >
          <span className="relative z-10">SUMMER '24</span>
          <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
        </Link>
      </motion.div>
    </nav>
  )
}