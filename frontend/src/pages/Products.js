import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products as productsApi } from '../lib/api'
import { ProductCard } from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')

  useEffect(() => {
    loadProducts()
  }, [search])

  const loadProducts = async () => {
    try {
      const response = await productsApi.getAll({ search: search || undefined })
      setProducts(response.data)
    } catch (error) {
      console.error('Failed to load products')
    }
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12">
          {search ? `Search: ${search}` : 'All Products'}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  )
}
