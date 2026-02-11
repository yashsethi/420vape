import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { products as productsApi, categories as categoriesApi } from '../lib/api'
import { ProductCard } from '../components/ProductCard'

export default function CategoryPage() {
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState(null)

  useEffect(() => {
    loadCategory()
  }, [slug])

  const loadCategory = async () => {
    try {
      const categoriesResponse = await categoriesApi.getAll()
      const foundCategory = categoriesResponse.data.find(c => c.slug === slug)
      setCategory(foundCategory)
      if (foundCategory) {
        const productsResponse = await productsApi.getAll({ category_id: foundCategory.id })
        setProducts(productsResponse.data)
      }
    } catch (error) {
      console.error('Failed to load category')
    }
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="category-page-title">
          {category?.name || slug.replace('-', ' ')}
        </h1>
        {category?.description && <p className="text-zinc-400 mb-12">{category.description}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  )
}
