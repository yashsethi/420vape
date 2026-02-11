import React from 'react'

export default function Privacy() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black uppercase tracking-widest neon-glow mb-12" data-testid="privacy-page-title">Privacy Policy</h1>
        <div className="glassmorphism p-8 border border-zinc-800 space-y-6 text-zinc-300">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">Information We Collect</h2>
            <p>We collect information you provide directly to us, including name, email address, shipping address, and payment information.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">How We Use Your Information</h2>
            <p>We use the information we collect to process orders, communicate with you, and improve our services.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">Information Sharing</h2>
            <p>We do not sell or share your personal information with third parties except as necessary to fulfill orders and comply with legal obligations.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">Security</h2>
            <p>We use industry-standard encryption and security measures to protect your personal information.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
