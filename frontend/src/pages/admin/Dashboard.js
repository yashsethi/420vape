import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { admin as adminApi } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    loadStats()
  }, [user])

  const loadStats = async () => {
    try {
      const response = await adminApi.getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Failed to load stats')
    }
  }

  if (!stats) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="admin-dashboard-title">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glassmorphism p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <Package className="w-12 h-12 text-primary" />
              <div>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Products</p>
                <p className="text-3xl font-bold" data-testid="total-products">{stats.total_products}</p>
              </div>
            </div>
          </div>
          <div className="glassmorphism p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <ShoppingCart className="w-12 h-12 text-primary" />
              <div>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Orders</p>
                <p className="text-3xl font-bold" data-testid="total-orders">{stats.total_orders}</p>
              </div>
            </div>
          </div>
          <div className="glassmorphism p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <Users className="w-12 h-12 text-primary" />
              <div>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Customers</p>
                <p className="text-3xl font-bold" data-testid="total-customers">{stats.total_customers}</p>
              </div>
            </div>
          </div>
          <div className="glassmorphism p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <DollarSign className="w-12 h-12 text-primary" />
              <div>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Revenue</p>
                <p className="text-3xl font-bold text-primary" data-testid="total-revenue">${stats.total_revenue.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/admin/products" className="glassmorphism p-6 border border-zinc-800 hover:border-primary transition-all group" data-testid="manage-products-link">
            <Package className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold uppercase tracking-wide">Manage Products</h2>
            <p className="text-zinc-400 text-sm mt-2">Add, edit, or remove products</p>
          </Link>
          <Link to="/admin/orders" className="glassmorphism p-6 border border-zinc-800 hover:border-primary transition-all group" data-testid="manage-orders-link">
            <ShoppingCart className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold uppercase tracking-wide">Manage Orders</h2>
            <p className="text-zinc-400 text-sm mt-2">View and update order status</p>
          </Link>
          <Link to="/admin/categories" className="glassmorphism p-6 border border-zinc-800 hover:border-primary transition-all group" data-testid="manage-categories-link">
            <Package className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold uppercase tracking-wide">Manage Categories</h2>
            <p className="text-zinc-400 text-sm mt-2">Add or edit product categories</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
