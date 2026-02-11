import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const categories = [
    { name: 'New In', slug: 'new-in' },
    { name: 'Disposable Vape Bars', slug: 'disposable' },
    { name: 'E-Liquids', slug: 'e-liquids' },
    { name: 'E-Cigarettes', slug: 'e-cigarettes' },
    { name: 'Coils', slug: 'coils' },
    { name: 'Nic Salts', slug: 'nic-salts' },
    { name: 'Nicotine Pouches', slug: 'pouches' },
    { name: 'Pods', slug: 'pods' },
    { name: 'Tanks', slug: 'tanks' },
    { name: 'Accessories', slug: 'accessories' },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`)
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 glassmorphism">
      {/* Top Bar */}
      <div className="border-b border-zinc-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
              <div className="text-3xl font-black tracking-widest uppercase neon-glow">
                420 VAPE
              </div>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 pr-12 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  data-testid="search-input"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 h-full px-4 text-zinc-400 hover:text-primary transition-colors"
                  data-testid="search-button"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-2 hover:text-primary transition-colors" data-testid="user-menu-trigger">
                    <User className="w-5 h-5" />
                    <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">{user.full_name}</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                    <DropdownMenuItem onClick={() => navigate('/profile')} data-testid="profile-menu-item">
                      My Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/orders')} data-testid="orders-menu-item">
                      My Orders
                    </DropdownMenuItem>
                    {user.role === 'admin' && (
                      <DropdownMenuItem onClick={() => navigate('/admin')} data-testid="admin-menu-item">
                        Admin Dashboard
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout} data-testid="logout-menu-item">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                  data-testid="login-button"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">Login</span>
                </button>
              )}

              {/* Cart */}
              <Link
                to="/cart"
                className="relative flex items-center gap-2 hover:text-primary transition-colors"
                data-testid="cart-link"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center" data-testid="cart-count">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden hover:text-primary transition-colors"
                data-testid="mobile-menu-toggle"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 py-4 overflow-x-auto">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors whitespace-nowrap"
                data-testid={`category-nav-${category.slug}`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-black">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <form onSubmit={handleSearch} className="w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                data-testid="mobile-search-input"
              />
            </form>
            <div className="space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors"
                  data-testid={`mobile-category-${category.slug}`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}