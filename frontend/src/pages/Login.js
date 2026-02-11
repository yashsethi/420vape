import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await login({ email, password })
      toast.success('Logged in successfully')
      if (result.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glassmorphism p-8 border border-zinc-800"
      >
        <h1 className="text-3xl font-black uppercase tracking-widest neon-glow mb-8 text-center" data-testid="login-page-title">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              required
              data-testid="login-email-input"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              required
              data-testid="login-password-input"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full skew-btn bg-primary hover:bg-primary-hover text-black py-3 font-bold uppercase tracking-wider transition-all disabled:opacity-50"
            data-testid="login-submit-button"
          >
            <span>{loading ? 'Loading...' : 'Login'}</span>
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary hover:text-primary-hover font-bold" data-testid="register-link">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
