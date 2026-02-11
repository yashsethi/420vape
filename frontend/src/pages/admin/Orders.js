import React, { useEffect, useState } from 'react'
import { orders as ordersApi } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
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
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="admin-orders-title">Manage Orders</h1>
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="glassmorphism p-6 border border-zinc-800" data-testid={`admin-order-${order.id}`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold uppercase tracking-wide">Order {order.order_number}</p>
                  <p className="text-sm text-zinc-500">{new Date(order.created_at).toLocaleDateString()}</p>
                  <p className="text-zinc-400 mt-2">{order.items.length} items</p>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-1 text-xs font-bold uppercase ${order.status === 'confirmed' ? 'bg-primary/10 text-primary border border-primary' : 'bg-zinc-800 text-zinc-400'}`}>
                    {order.status}
                  </span>
                  <p className="text-primary font-bold mt-2">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
