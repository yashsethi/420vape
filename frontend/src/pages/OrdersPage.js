import React, { useEffect, useState } from 'react'
import { orders as ordersApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadOrders()
  }, [user])

  const loadOrders = async () => {
    try {
      const response = await ordersApi.getAll()
      setOrders(response.data)
    } catch (error) {
      console.error('Failed to load orders')
    }
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="orders-page-title">My Orders</h1>
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="glassmorphism p-6 border border-zinc-800" data-testid={`order-${order.id}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-bold uppercase tracking-wide">Order {order.order_number}</p>
                  <p className="text-sm text-zinc-500">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`px-4 py-1 text-xs font-bold uppercase ${order.status === 'confirmed' ? 'bg-primary/10 text-primary border border-primary' : 'bg-zinc-800 text-zinc-400'}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">{order.items.length} items</span>
                <span className="text-primary font-bold">${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
