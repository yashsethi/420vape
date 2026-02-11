import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Star, ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext'

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL

  const handleAddToCart = async (e) => {
    e.preventDefault()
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

  const price = product.sale_price || product.base_price
  const hasDiscount = product.sale_price && product.sale_price < product.base_price

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-zinc-900/50 border border-zinc-800 hover:border-primary transition-all duration-300 overflow-hidden"
      data-testid={`product-card-${product.id}`}
    >
      <Link to={`/product/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-zinc-900">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0].startsWith('http') ? product.images[0] : `${BACKEND_URL}${product.images[0]}`}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-600">
              No Image
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.new_in && (
              <span className="bg-primary text-black text-xs font-bold uppercase px-3 py-1 skew-btn">
                <span>New</span>
              </span>
            )}
            {hasDiscount && (
              <span className="bg-red-600 text-white text-xs font-bold uppercase px-3 py-1 skew-btn">
                <span>Sale</span>
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-4 space-y-3">
          {/* Brand */}
          <p className="text-xs text-zinc-500 uppercase tracking-wider">{product.brand}</p>
          
          {/* Name */}
          <h3 className="text-lg font-bold uppercase tracking-wide line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Rating */}
          {product.review_count > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-primary fill-primary' : 'text-zinc-700'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-zinc-400">({product.review_count})</span>
            </div>
          )}
          
          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">${price.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-sm text-zinc-500 line-through">${product.base_price.toFixed(2)}</span>
            )}
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-primary hover:bg-primary-hover text-black font-bold uppercase tracking-wider py-3 transition-all duration-300 flex items-center justify-center gap-2"
        data-testid={`add-to-cart-${product.id}`}
      >
        <ShoppingCart className="w-4 h-4" />
        Add to Cart
      </button>
    </motion.div>
  )
}