export interface ProductImage {
  _id: string
  url: string
  alt?: string
}

export interface ProductColor {
  name: string
  value: string
  hex: string
}

export interface ProductSize {
  size: string
  inStock: boolean
}

export interface Product {
  _id: string
  title: string
  slug: string
  description: string
  price: number
  discountPrice?: number
  category: string
  images: ProductImage[]
  colors: ProductColor[]
  sizes: ProductSize[]
  stock: number
  tags: string[]
  rating: number
  reviewCount: number
  isFeatured: boolean
  isNewArrival: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  _id: string
  title: string
  slug: string
  description: string
  productCount: number
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor: ProductColor
  selectedSize: ProductSize
}