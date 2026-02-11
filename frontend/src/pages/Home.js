import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react'
import { products as productsApi } from '../lib/api'
import { ProductCard } from '../components/ProductCard'
import { ParticlesBackground } from '../components/ParticlesBackground'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [newProducts, setNewProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const [featured, newIn] = await Promise.all([
        productsApi.getAll({ featured: true, limit: 8 }),
        productsApi.getAll({ new_in: true, limit: 8 }),
      ])
      setFeaturedProducts(featured.data)
      setNewProducts(newIn.data)
    } catch (error) {
      console.error('Failed to load products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <ParticlesBackground />
        
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1672980818038-8636473c61eb?w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-block mb-6"
            >
              <span className="bg-primary/10 border border-primary text-primary px-4 py-2 text-sm font-bold uppercase tracking-wider skew-btn">
                <span>Premium Vaping Products</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-widest leading-tight mb-6 neon-glow"
              data-testid="hero-title"
            >
              Explore The
              <br />
              Universe Of Flavor
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-xl sm:text-2xl text-zinc-300 mb-12 max-w-2xl"
            >
              Discover premium vapes, e-liquids, and accessories. 
              Experience vaping at the speed of light.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/category/new-in"
                className="skew-btn bg-primary hover:bg-primary-hover text-black px-8 py-4 font-bold uppercase tracking-wider transition-all duration-300 hover:neon-border inline-flex items-center gap-2"
                data-testid="shop-now-button"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="skew-btn bg-transparent border-2 border-primary text-primary px-8 py-4 font-bold uppercase tracking-wider hover:bg-primary/10 transition-all duration-300 inline-flex items-center gap-2"
                data-testid="browse-categories-button"
              >
                <span>Browse All</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 border-y border-zinc-800 bg-zinc-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 p-6 bg-zinc-900/50 border border-zinc-800 hover:border-primary transition-all"
            >
              <Truck className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-1">Fast Shipping</h3>
                <p className="text-sm text-zinc-400">Free delivery on orders over $50</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 p-6 bg-zinc-900/50 border border-zinc-800 hover:border-primary transition-all"
            >
              <Shield className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-1">Secure Payment</h3>
                <p className="text-sm text-zinc-400">100% secure transactions</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 p-6 bg-zinc-900/50 border border-zinc-800 hover:border-primary transition-all"
            >
              <Zap className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-1">Premium Quality</h3>
                <p className="text-sm text-zinc-400">Only authentic products</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New In Section */}
      {newProducts.length > 0 && (
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl font-black uppercase tracking-widest neon-glow"
                  data-testid="new-in-section"
                >
                  New In
                </motion.h2>
                <p className="text-zinc-400 mt-2">Check out our latest arrivals</p>
              </div>
              <Link
                to="/category/new-in"
                className="text-primary hover:text-primary-hover font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-zinc-950">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl font-black uppercase tracking-widest neon-glow"
                  data-testid="featured-section"
                >
                  Featured Products
                </motion.h2>
                <p className="text-zinc-400 mt-2">Our most popular items</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glassmorphism p-12 border-2 border-primary/20"
            >
              <h2 className="text-4xl font-black uppercase tracking-widest neon-glow mb-4">
                Stay Updated
              </h2>
              <p className="text-zinc-400 mb-8">
                Subscribe to our newsletter for exclusive deals and new arrivals
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" data-testid="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-zinc-900/50 border-zinc-800 text-white px-6 py-4 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  data-testid="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="skew-btn bg-primary hover:bg-primary-hover text-black px-8 py-4 font-bold uppercase tracking-wider transition-all duration-300"
                  data-testid="newsletter-subscribe-button"
                >
                  <span>Subscribe</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
