import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ Queries
export const productsQuery = `*[_type == "product"] {
  _id,
  title,
  slug,
  description,
  price,
  discountPrice,
  "category": category->title,
  "images": images[]{
    asset->{
      _id,
      url
    },
    alt
  },
  colors,
  sizes,
  stock,
  tags,
  rating,
  reviewCount,
  isFeatured,
  isNewArrival
}`

export const featuredProductsQuery = `*[_type == "product" && isFeatured == true] | order(_createdAt desc) [0...8] {
  _id,
  title,
  slug,
  price,
  discountPrice,
  "image": images[0].asset->url,
  "category": category->title,
  colors,
  rating
}`

export const productBySlugQuery = `*[_type == "product" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  price,
  discountPrice,
  "category": category->{
    title,
    slug
  },
  "images": images[]{
    asset->{
      _id,
      url
    },
    alt
  },
  colors,
  sizes,
  stock,
  tags,
  rating,
  reviewCount,
  relatedProducts[]->{
    _id,
    title,
    slug,
    price,
    discountPrice,
    "image": images[0].asset->url
  }
}`

export const categoriesQuery = `*[_type == "category"] {
  _id,
  title,
  slug,
  description,
  "productCount": count(*[_type == "product" && references(^._id)])
}`