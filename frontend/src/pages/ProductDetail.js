import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products as productsApi, reviews as reviewsApi } from '../lib/api'
import { ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { toast } from 'sonner'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])
  const { addToCart } = useCart()
  const { user } = useAuth()
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL

  useEffect(() => {
    loadProduct()
    loadReviews()
  }, [id])

  const loadProduct = async () => {
    try {
      const response = await productsApi.getById(id)
      setProduct(response.data)
    } catch (error) {
      console.error('Failed to load product')
    }
  }

  const loadReviews = async () => {
    try {
      const response = await reviewsApi.getByProduct(id)
      setReviews(response.data)
    } catch (error) {
      console.error('Failed to load reviews')
    }
  }

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart')
      setTimeout(() => navigate('/login'), 1000)
      return
    }
    try {
      await addToCart(product.id, null, 1)
      toast.success('Added to cart')
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  if (!product) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  const price = product.sale_price || product.base_price

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-zinc-900 border border-zinc-800">
            {product.images?.[0] && (
              <img
                src={product.images[0].startsWith('http') ? product.images[0] : `${BACKEND_URL}${product.images[0]}`}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-zinc-500 uppercase tracking-wider mb-2">{product.brand}</p>
              <h1 className="text-4xl font-black uppercase tracking-wide neon-glow" data-testid="product-detail-title">{product.name}</h1>
            </div>
            {product.review_count > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-primary fill-primary' : 'text-zinc-700'}`} />
                  ))}
                </div>
                <span className="text-zinc-400">({product.review_count} reviews)</span>
              </div>
            )}
            <div className="text-4xl font-bold text-primary">${price.toFixed(2)}</div>
            <p className="text-zinc-300">{product.description}</p>
            <button
              onClick={handleAddToCart}
              className="w-full skew-btn bg-primary hover:bg-primary-hover text-black py-4 font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              data-testid="add-to-cart-button"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
        {reviews.length > 0 && (
          <div className="mt-24">
            <h2 className="text-3xl font-black uppercase tracking-widest neon-glow mb-8">Reviews</h2>
            <div className="space-y-6">
              {reviews.map(review => (
                <div key={review.id} className="glassmorphism p-6 border border-zinc-800">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-primary fill-primary' : 'text-zinc-700'}`} />
                      ))}
                    </div>
                    <span className="font-bold">{review.user_name}</span>
                    {review.verified_purchase && <span className="text-xs bg-primary/10 text-primary px-2 py-1 border border-primary">Verified</span>}
                  </div>
                  <p className="text-zinc-300">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
