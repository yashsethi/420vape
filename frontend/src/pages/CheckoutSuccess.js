import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { payment as paymentApi } from '../lib/api'
import { CheckCircle, Loader2 } from 'lucide-react'

export default function CheckoutSuccess() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [status, setStatus] = useState('checking')
  const [orderId, setOrderId] = useState(null)

  useEffect(() => {
    if (sessionId) {
      pollPaymentStatus()
    }
  }, [sessionId])

  const pollPaymentStatus = async (attempt = 0) => {
    if (attempt >= 5) {
      setStatus('timeout')
      return
    }

    try {
      const response = await paymentApi.getCheckoutStatus(sessionId)
      if (response.data.payment_status === 'paid') {
        setStatus('success')
        setOrderId(response.data.order_id)
      } else if (response.data.status === 'expired') {
        setStatus('failed')
      } else {
        setTimeout(() => pollPaymentStatus(attempt + 1), 2000)
      }
    } catch (error) {
      console.error('Failed to check payment status')
      setTimeout(() => pollPaymentStatus(attempt + 1), 2000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-24">
      <div className="text-center max-w-md mx-auto">
        {status === 'checking' && (
          <>
            <Loader2 className="w-24 h-24 text-primary animate-spin mx-auto mb-8" />
            <h1 className="text-3xl font-black uppercase tracking-widest neon-glow mb-4" data-testid="payment-checking">Processing Payment...</h1>
            <p className="text-zinc-400">Please wait while we confirm your payment</p>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle className="w-24 h-24 text-primary mx-auto mb-8" />
            <h1 className="text-3xl font-black uppercase tracking-widest neon-glow mb-4" data-testid="payment-success">Payment Successful!</h1>
            <p className="text-zinc-400 mb-8">Thank you for your order. Your order has been confirmed.</p>
            <div className="space-y-4">
              <Link to={`/orders`} className="block skew-btn bg-primary hover:bg-primary-hover text-black px-8 py-3 font-bold uppercase tracking-wider transition-all" data-testid="view-orders-button">
                <span>View Orders</span>
              </Link>
              <Link to="/" className="block text-primary hover:text-primary-hover font-bold uppercase tracking-wider transition-colors">
                Continue Shopping
              </Link>
            </div>
          </>
        )}
        {status === 'failed' && (
          <>
            <h1 className="text-3xl font-black uppercase tracking-widest text-red-500 mb-4" data-testid="payment-failed">Payment Failed</h1>
            <p className="text-zinc-400 mb-8">Your payment could not be processed. Please try again.</p>
            <Link to="/cart" className="block skew-btn bg-primary hover:bg-primary-hover text-black px-8 py-3 font-bold uppercase tracking-wider transition-all">
              <span>Back to Cart</span>
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
