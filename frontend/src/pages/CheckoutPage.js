import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orders as ordersApi, products as productsApi, payment as paymentApi } from '../lib/api'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()
  const { user } = useAuth()
  const [products, setProducts] = useState({})
  const [shippingAddress, setShippingAddress] = useState({
    full_name: user?.full_name || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'USA'
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    if (cart.length === 0) {
      navigate('/cart')
      return
    }
    loadProducts()
  }, [cart, user])

  const loadProducts = async () => {
    const loaded = {}
    for (const item of cart) {
      try {
        const response = await productsApi.getById(item.product_id)
        loaded[item.product_id] = response.data
      } catch (error) {
        console.error(`Failed to load product`)
      }
    }
    setProducts(loaded)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const orderItems = cart.map(item => {
        const product = products[item.product_id]
        const price = product.sale_price || product.base_price
        return {
          product_id: item.product_id,
          product_name: product.name,
          variant_name: item.variant_name,
          quantity: item.quantity,
          price
        }
      })

      const orderResponse = await ordersApi.create({
        user_id: user.id,
        items: orderItems,
        subtotal,
        shipping,
        tax,
        total,
        shipping_address: shippingAddress
      })

      const checkoutResponse = await paymentApi.createCheckoutSession({
        order_id: orderResponse.data.id,
        origin_url: window.location.origin
      })

      window.location.href = checkoutResponse.data.url
    } catch (error) {
      toast.error('Checkout failed')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="checkout-page-title">Checkout</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glassmorphism p-6 border border-zinc-800">
              <h2 className="text-2xl font-black uppercase tracking-wider neon-glow mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">Full Name</label>
                  <input
                    type="text"
                    value={shippingAddress.full_name}
                    onChange={(e) => setShippingAddress({...shippingAddress, full_name: e.target.value})}
                    className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    required
                    data-testid="checkout-full-name"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">Address</label>
                  <input
                    type="text"
                    value={shippingAddress.address}
                    onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                    className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    required
                    data-testid="checkout-address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">City</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                    className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    required
                    data-testid="checkout-city"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">State</label>
                  <input
                    type="text"
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                    className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    required
                    data-testid="checkout-state"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">ZIP Code</label>
                  <input
                    type="text"
                    value={shippingAddress.zip}
                    onChange={(e) => setShippingAddress({...shippingAddress, zip: e.target.value})}
                    className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    required
                    data-testid="checkout-zip"
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="glassmorphism p-6 border border-zinc-800 space-y-4 sticky top-24">
              <h2 className="text-2xl font-black uppercase tracking-wider neon-glow">Order Summary</h2>
              <div className="space-y-2 py-4 border-y border-zinc-800">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span data-testid="checkout-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span data-testid="checkout-shipping">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span data-testid="checkout-tax">${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-primary" data-testid="checkout-total">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full skew-btn bg-primary hover:bg-primary-hover text-black py-4 font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                data-testid="place-order-button"
              >
                <span>{loading ? 'Processing...' : 'Place Order'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
