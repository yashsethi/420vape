import React from 'react'

export default function Terms() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="terms-page-title">Terms & Conditions</h1>
        <div className="glassmorphism p-8 border border-zinc-800 space-y-6 text-zinc-300">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Age Restriction</h2>
            <p>You must be 18 years or older to purchase products from this website. By making a purchase, you confirm that you meet this age requirement.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Product Information</h2>
            <p>All products contain nicotine, which is an addictive substance. Use at your own risk.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Returns & Refunds</h2>
            <p>Due to health and safety regulations, we cannot accept returns on opened products. Unopened products may be returned within 30 days of purchase.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Shipping</h2>
            <p>We only ship to locations where vaping products are legal. Shipping restrictions apply based on local regulations.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
