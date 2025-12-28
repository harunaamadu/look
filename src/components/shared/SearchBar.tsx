'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Clock, TrendingUp, ChevronRight, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { client, productsQuery } from '@/lib/sanity'
import { Product } from '@/types/product'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useDebounce } from '@/lib/hooks/useDebounce'

interface SearchBarProps {
  isOpen: boolean
  onClose: () => void
}

interface SearchHistoryItem {
  id: string
  query: string
  timestamp: number
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([])
  const [trendingSearches] = useState([
    'Summer Dresses',
    'Sneakers',
    'Denim Jackets',
    'Handbags',
    'Activewear',
    'Linen Shirts',
  ])
  
  const debouncedSearch = useDebounce(searchQuery, 300)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('look-search-history')
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save search history to localStorage
  useEffect(() => {
    if (searchHistory.length > 0) {
      localStorage.setItem('look-search-history', JSON.stringify(searchHistory))
    }
  }, [searchHistory])

  // Focus input when search opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  // Search function
  const performSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsLoading(true)
    try {
      const products: Product[] = await client.fetch(productsQuery)
      
      const filtered = products.filter(product => {
        const searchLower = query.toLowerCase()
        return (
          product.title.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
          product.category.toLowerCase().includes(searchLower)
        )
      })
      
      setSearchResults(filtered.slice(0, 8)) // Limit to 8 results

      // Add to search history
      if (query.trim() && !searchHistory.some(item => item.query.toLowerCase() === query.toLowerCase())) {
        const newHistoryItem: SearchHistoryItem = {
          id: Date.now().toString(),
          query: query.trim(),
          timestamp: Date.now(),
        }
        setSearchHistory(prev => [newHistoryItem, ...prev.slice(0, 9)]) // Keep last 10 searches
      }
    } catch (error) {
      console.error('Search failed:', error)
      setSearchResults([])
    } finally {
      setIsLoading(false)
    }
  }, [searchHistory])

  // Debounced search effect
  useEffect(() => {
    performSearch(debouncedSearch)
  }, [debouncedSearch, performSearch])

  // Handle search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      onClose()
    }
  }

  // Clear search history
  const clearSearchHistory = () => {
    setSearchHistory([])
    localStorage.removeItem('look-search-history')
  }

  // Remove single history item
  const removeHistoryItem = (id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id))
  }

  // Use recent search
  const useRecentSearch = (query: string) => {
    setSearchQuery(query)
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (!isOpen) {
          // This would trigger the search bar open
        }
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // Animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -20 },
    visible: { opacity: 1, scale: 1, y: 0 },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />

          {/* Search Modal */}
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={modalVariants}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed left-1/2 top-20 z-[70] w-full max-w-2xl -translate-x-1/2"
          >
            <div className="mx-4 overflow-hidden rounded-xl border bg-background shadow-2xl">
              {/* Search Input */}
              <div className="border-b p-4">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    ref={inputRef}
                    type="search"
                    placeholder="Search for products, brands, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-14 pl-12 pr-20 text-base"
                  />
                  <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
                    {searchQuery && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setSearchQuery('')}
                        className="h-8 w-8"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                    <span className="hidden text-xs text-muted-foreground md:inline">
                      Press <kbd className="ml-1 rounded border px-1.5 py-0.5">ESC</kbd> to close
                    </span>
                  </div>
                </form>
              </div>

              {/* Search Content */}
              <div className="max-h-[60vh] overflow-y-auto">
                {isLoading ? (
                  // Loading State
                  <div className="flex items-center justify-center p-8">
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    <span className="text-muted-foreground">Searching...</span>
                  </div>
                ) : searchQuery ? (
                  // Search Results
                  <>
                    {searchResults.length > 0 ? (
                      <div className="p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-muted-foreground">
                            Found {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleSearchSubmit}
                            className="text-sm"
                          >
                            View all results
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </div>

                        <div className="space-y-3">
                          {searchResults.map((product) => (
                            <Link
                              key={product._id}
                              href={`/products/${product.slug}`}
                              onClick={onClose}
                              className="group flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-accent"
                            >
                              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                                {product.images[0] && (
                                  <Image
                                    src={urlFor(product.images[0]).width(100).height(100).url()}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                    sizes="64px"
                                  />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="truncate font-medium group-hover:text-primary">
                                  {product.title}
                                </h4>
                                <p className="truncate text-sm text-muted-foreground">
                                  {product.category}
                                </p>
                                <div className="mt-1 flex items-center gap-2">
                                  <span className="font-medium">
                                    ${product.discountPrice || product.price}
                                  </span>
                                  {product.discountPrice && (
                                    <span className="text-sm text-muted-foreground line-through">
                                      ${product.price}
                                    </span>
                                  )}
                                  {product.isNewArrival && (
                                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                                      New
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      // No Results
                      <div className="p-8 text-center">
                        <Search className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">No results found</h3>
                        <p className="mt-2 text-muted-foreground">
                          Try different keywords or browse our categories
                        </p>
                        <div className="mt-6">
                          <Button variant="outline" asChild>
                            <Link href="/products" onClick={onClose}>
                              Browse All Products
                            </Link>
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  // Empty State - Show History & Trending
                  <div className="p-4">
                    {/* Recent Searches */}
                    {searchHistory.length > 0 && (
                      <div className="mb-6">
                        <div className="mb-3 flex items-center justify-between">
                          <h3 className="flex items-center text-sm font-semibold">
                            <Clock className="mr-2 h-4 w-4" />
                            Recent Searches
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearSearchHistory}
                            className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                          >
                            Clear all
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {searchHistory.map((item) => (
                            <div
                              key={item.id}
                              className="group flex items-center justify-between rounded-lg p-2 hover:bg-accent"
                            >
                              <button
                                onClick={() => useRecentSearch(item.query)}
                                className="flex-1 text-left text-sm"
                              >
                                {item.query}
                              </button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeHistoryItem(item.id)}
                                className="invisible h-6 w-6 group-hover:visible"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trending Searches */}
                    <div>
                      <h3 className="mb-3 flex items-center text-sm font-semibold">
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Trending Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((trend) => (
                          <Button
                            key={trend}
                            variant="outline"
                            size="sm"
                            onClick={() => useRecentSearch(trend)}
                            className="rounded-full"
                          >
                            {trend}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Categories */}
                    <div className="mt-8">
                      <h3 className="mb-3 text-sm font-semibold">Popular Categories</h3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {[
                          { name: 'Dresses', href: '/products/category/dresses' },
                          { name: 'Tops', href: '/products/category/tops' },
                          { name: 'Bottoms', href: '/products/category/bottoms' },
                          { name: 'Outerwear', href: '/products/category/outerwear' },
                          { name: 'Shoes', href: '/products/category/shoes' },
                          { name: 'Accessories', href: '/products/category/accessories' },
                        ].map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            onClick={onClose}
                            className="rounded-lg border p-3 text-center text-sm transition-colors hover:border-primary hover:bg-accent"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions Footer */}
              <div className="border-t p-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline">
                      Try searching for:
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => useRecentSearch('dress')}
                        className="rounded-full border px-3 py-1 text-xs hover:border-primary"
                      >
                        dress
                      </button>
                      <button
                        onClick={() => useRecentSearch('jeans')}
                        className="rounded-full border px-3 py-1 text-xs hover:border-primary"
                      >
                        jeans
                      </button>
                      <button
                        onClick={() => useRecentSearch('shoes')}
                        className="rounded-full border px-3 py-1 text-xs hover:border-primary"
                      >
                        shoes
                      </button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="h-auto p-0"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}