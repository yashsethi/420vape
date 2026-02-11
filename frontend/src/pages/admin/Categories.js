import React, { useEffect, useState } from 'react'
import { categories as categoriesApi } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', slug: '', description: '' })
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    loadCategories()
  }, [user])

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
      await categoriesApi.create(formData)
      toast.success('Category created')
      setShowForm(false)
      setFormData({ name: '', slug: '', description: '' })
      loadCategories()
    } catch (error) {
      toast.error('Failed to create category')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return
    try {
      await categoriesApi.delete(id)
      toast.success('Category deleted')
      loadCategories()
    } catch (error) {
      toast.error('Failed to delete category')
    }
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-black uppercase tracking-widest neon-glow" data-testid="admin-categories-title">Manage Categories</h1>
          <button
            onClick={() => setShowForm(true)}
            className="skew-btn bg-primary hover:bg-primary-hover text-black px-6 py-3 font-bold uppercase tracking-wider transition-all flex items-center gap-2"
            data-testid="add-category-button"
          >
            <Plus className="w-5 h-5" />
            <span>Add Category</span>
          </button>
        </div>

        {showForm && (
          <div className="glassmorphism p-8 border border-zinc-800 mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wide mb-6">Add Category</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Category Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required data-testid="category-name-input" />
              <input type="text" placeholder="Slug" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" required />
              <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-zinc-900/50 border-zinc-800 text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" rows="3"></textarea>
              <div className="flex gap-4">
                <button type="submit" className="skew-btn bg-primary hover:bg-primary-hover text-black px-6 py-3 font-bold uppercase tracking-wider transition-all" data-testid="submit-category-button">
                  <span>Create</span>
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="skew-btn bg-transparent border-2 border-primary text-primary px-6 py-3 font-bold uppercase tracking-wider hover:bg-primary/10 transition-all">
                  <span>Cancel</span>
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {categories.map(category => (
            <div key={category.id} className="glassmorphism p-6 border border-zinc-800 flex justify-between items-center" data-testid={`category-row-${category.id}`}>
              <div>
                <h3 className="font-bold uppercase tracking-wide">{category.name}</h3>
                <p className="text-sm text-zinc-500">{category.slug}</p>
                {category.description && <p className="text-zinc-400 mt-2">{category.description}</p>}
              </div>
              <button onClick={() => handleDelete(category.id)} className="p-2 hover:text-red-500 transition-colors" data-testid={`delete-category-${category.id}`}>
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
