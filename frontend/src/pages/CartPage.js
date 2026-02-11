import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products as productsApi } from '../lib/api'
import { Trash2, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'

export default function CartPage() {
  const { cart, updateQuantity, removeItem, loadCart } = useCart()
  const [products, setProducts] = useState({})
  const navigate = useNavigate()
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL

  useEffect(() => {
    loadCart()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [cart])

  const loadProducts = async () => {
    const productIds = [...new Set(cart.map(item => item.product_id))]
    const loaded = {}
    for (const id of productIds) {
      try {
        const response = await productsApi.getById(id)
        loaded[id] = response.data
      } catch (error) {
        console.error(`Failed to load product ${id}`)
      }
    }
    setProducts(loaded)
  }

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return
    await updateQuantity(itemId, newQuantity)
  }

  const handleRemove = async (itemId) => {
    await removeItem(itemId)
    toast.success('Item removed from cart')
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = products[item.product_id]
    if (!product) return sum
    const price = product.sale_price || product.base_price
    return sum + (price * item.quantity)
  }, 0)

  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center py-24">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-zinc-700 mx-auto mb-4" />
          <h2 className="text-3xl font-black uppercase tracking-widest neon-glow mb-4" data-testid="empty-cart-message">Your cart is empty</h2>
          <Link to="/" className="inline-block skew-btn bg-primary hover:bg-primary-hover text-black px-8 py-3 font-bold uppercase tracking-wider transition-all">
            <span>Start Shopping</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="cart-page-title">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => {
              const product = products[item.product_id]
              if (!product) return null
              const price = product.sale_price || product.base_price
              return (
                <div key={item.id} className="glassmorphism p-6 border border-zinc-800 flex gap-6" data-testid={`cart-item-${item.id}`}>
                  <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 flex-shrink-0">
                    {product.images?.[0] && (
                      <img
                        src={product.images[0].startsWith('http') ? product.images[0] : `${BACKEND_URL}${product.images[0]}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold uppercase tracking-wide">{product.name}</h3>
                    <p className="text-sm text-zinc-500">{product.brand}</p>
                    <p className="text-primary font-bold mt-2">${price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-900/50">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:text-primary transition-colors"
                        data-testid={`decrease-quantity-${item.id}`}
                      >-</button>
                      <span className="px-3" data-testid={`quantity-${item.id}`}>{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:text-primary transition-colors"
                        data-testid={`increase-quantity-${item.id}`}
                      >+</button>
                    </div>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-zinc-500 hover:text-red-500 transition-colors"
                      data-testid={`remove-item-${item.id}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          <div>
            <div className="glassmorphism p-6 border border-zinc-800 space-y-4 sticky top-24">
              <h2 className="text-2xl font-black uppercase tracking-wider neon-glow">Order Summary</h2>
              <div className="space-y-2 py-4 border-y border-zinc-800">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span data-testid="cart-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span data-testid="cart-shipping">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span data-testid="cart-tax">${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-primary" data-testid="cart-total">${total.toFixed(2)}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full skew-btn bg-primary hover:bg-primary-hover text-black py-4 font-bold uppercase tracking-wider transition-all"
                data-testid="proceed-to-checkout-button"
              >
                <span>Proceed to Checkout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
