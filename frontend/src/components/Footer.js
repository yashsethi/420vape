import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-black mt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black tracking-widest uppercase neon-glow">
              420 VAPE
            </h3>
            <p className="text-zinc-400 text-sm">
              Explore the Universe of Flavor. Premium vaping products for adults 18+.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-primary transition-colors" data-testid="facebook-link">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-primary transition-colors" data-testid="twitter-link">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-primary transition-colors" data-testid="instagram-link">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-primary transition-colors" data-testid="youtube-link">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/category/new-in" className="text-zinc-400 hover:text-primary transition-colors">New In</Link></li>
              <li><Link to="/category/disposable" className="text-zinc-400 hover:text-primary transition-colors">Disposable Vapes</Link></li>
              <li><Link to="/category/e-liquids" className="text-zinc-400 hover:text-primary transition-colors">E-Liquids</Link></li>
              <li><Link to="/category/accessories" className="text-zinc-400 hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="text-zinc-400 hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/shipping" className="text-zinc-400 hover:text-primary transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-zinc-400 hover:text-primary transition-colors">Returns</Link></li>
              <li><Link to="/faq" className="text-zinc-400 hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="text-zinc-400 hover:text-primary transition-colors" data-testid="terms-link">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-zinc-400 hover:text-primary transition-colors" data-testid="privacy-link">Privacy Policy</Link></li>
              <li><Link to="/age-policy" className="text-zinc-400 hover:text-primary transition-colors">Age Verification Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="bg-zinc-900/50 border border-zinc-800 p-6 mb-6">
            <p className="text-xs text-zinc-500 text-center">
              <strong className="text-zinc-400">WARNING:</strong> This product contains nicotine. 
              Nicotine is an addictive chemical. Products sold on this site are intended for adult smokers. 
              You must be of legal smoking age in your territory to purchase products. 
              Please consult your physician before use if you have any medical condition or are taking any medication. 
              Keep out of reach of children and pets.
            </p>
          </div>
          <p className="text-center text-sm text-zinc-600">
            © {new Date().getFullYear()} 420 VAPE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}