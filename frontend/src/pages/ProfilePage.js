import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { User } from 'lucide-react'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="profile-page-title">My Profile</h1>
        <div className="glassmorphism p-8 border border-zinc-800">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-black" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user.full_name}</h2>
              <p className="text-zinc-400">{user.email}</p>
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 border border-primary uppercase mt-2 inline-block">{user.role}</span>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full skew-btn bg-transparent border-2 border-primary text-primary py-3 font-bold uppercase tracking-wider hover:bg-primary/10 transition-all"
            data-testid="logout-button"
          >
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}
