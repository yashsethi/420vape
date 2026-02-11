import React, { useEffect, useState } from 'react'
import { products as productsApi, admin as adminApi, categories as categoriesApi } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Trash2, Edit, Plus } from 'lucide-react'
import { toast } from 'sonner'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({
    name: '', description: '', category_id: '', brand: '', sku: '', base_price: 0,
    sale_price: null, stock: 0, images: [], tags: [], featured: false, new_in: false
  })
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    loadProducts()
    loadCategories()
  }, [user])

  const loadProducts = async () => {
    try {
      const response = await productsApi.getAll({ limit: 100 })
      setProducts(response.data)
    } catch (error) {
      console.error('Failed to load products')
    }
  }

  const loadCategories = async () => {
    try {
      const response = await categoriesApi.getAll()
      setCategories(response.data)
    } catch (error) {
      console.error('Failed to load categories')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = { ...formData, base_price: parseFloat(formData.base_price), variants: [] }
      if (formData.sale_price) data.sale_price = parseFloat(formData.sale_price)
      
      if (editingProduct) {
        await productsApi.update(editingProduct.id, data)
        toast.success('Product updated')
      } else {
        await productsApi.create(data)
        toast.success('Product created')
      }
      setShowForm(false)
      setEditingProduct(null)
      loadProducts()
    } catch (error) {
      toast.error('Failed to save product')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await productsApi.delete(id)
      toast.success('Product deleted')
      loadProducts()
    } catch (error) {
      toast.error('Failed to delete product')
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData(product)
    setShowForm(true)
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-black uppercase tracking-widest neon-glow" data-testid="admin-products-title">Manage Products</h1>
          <button
            onClick={() => { setShowForm(true); setEditingProduct(null); setFormData({ name: '', description: '', category_id: '', brand: '', sku: '', base_price: 0, sale_price: null, stock: 0, images: [], tags: [], featured: false, new_in: false }) }}
            className="skew-btn bg-primary hover:bg-primary-hover text-black px-6 py-3 font-bold uppercase tracking-wider transition-all flex items-center gap-2"
            data-testid="add-product-button"
          >
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </button>
        </div>

        {showForm && (
          <div className="glassmorphism p-8 border border-zinc-800 mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wide mb-6">{editingProduct ? 'Edit' : 'Add'} Product</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required data-testid="product-name-input" />
              <input type="text" placeholder="Brand" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required />
              <input type="text" placeholder="SKU" value={formData.sku} onChange={(e) => setFormData({...formData, sku: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required />
              <select value={formData.category_id} onChange={(e) => setFormData({...formData, category_id: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required>
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
              <input type="number" step="0.01" placeholder="Base Price" value={formData.base_price} onChange={(e) => setFormData({...formData, base_price: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required />
              <input type="number" step="0.01" placeholder="Sale Price (optional)" value={formData.sale_price || ''} onChange={(e) => setFormData({...formData, sale_price: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" />
              <input type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required />
              <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full md:col-span-2 bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" rows="3" required></textarea>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({...formData, featured: e.target.checked})} />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.new_in} onChange={(e) => setFormData({...formData, new_in: e.target.checked})} />
                  <span>New In</span>
                </label>
              </div>
              <div className="md:col-span-2 flex gap-4">
                <button type="submit" className="skew-btn bg-primary hover:bg-primary-hover text-black px-6 py-3 font-bold uppercase tracking-wider transition-all" data-testid="submit-product-button">
                  <span>{editingProduct ? 'Update' : 'Create'}</span>
                </button>
                <button type="button" onClick={() => { setShowForm(false); setEditingProduct(null) }} className="skew-btn bg-transparent border-2 border-primary text-primary px-6 py-3 font-bold uppercase tracking-wider hover:bg-primary/10 transition-all">
                  <span>Cancel</span>
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {products.map(product => (
            <div key={product.id} className="glassmorphism p-6 border border-zinc-800 flex justify-between items-center" data-testid={`product-row-${product.id}`}>
              <div>
                <h3 className="font-bold uppercase tracking-wide">{product.name}</h3>
                <p className="text-sm text-zinc-500">{product.brand} - {product.sku}</p>
                <p className="text-primary font-bold mt-2">${product.base_price.toFixed(2)}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(product)} className="p-2 hover:text-primary transition-colors" data-testid={`edit-product-${product.id}`}>
                  <Edit className="w-5 h-5" />
                </button>
                <button onClick={() => handleDelete(product.id)} className="p-2 hover:text-red-500 transition-colors" data-testid={`delete-product-${product.id}`}>
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
