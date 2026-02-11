import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield } from 'lucide-react'

export const AgeVerification = () => {
  const [verified, setVerified] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const isVerified = sessionStorage.getItem('age_verified')
    if (!isVerified) {
      setShow(true)
    } else {
      setVerified(true)
    }
  }, [])

  const handleVerify = () => {
    sessionStorage.setItem('age_verified', 'true')
    setVerified(true)
    setShow(false)
  }

  if (verified || !show) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
        data-testid="age-verification-modal"
      >
        <div className="relative w-full h-full flex items-center justify-center" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1711662171213-4141abec218f?w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <div className="absolute inset-0 bg-black/80"></div>
          
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative z-10 max-w-2xl mx-4 p-12 glassmorphism border-2 border-primary/20"
          >
            <div className="flex flex-col items-center text-center space-y-8">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Shield className="w-24 h-24 text-primary" strokeWidth={1} />
              </motion.div>
              
              <div className="space-y-4">
                <h1 className="text-5xl font-black tracking-widest uppercase neon-glow">
                  Age Verification
                </h1>
                <p className="text-xl text-zinc-400 tracking-wide">
                  This site contains products intended for adults 18 years or older.
                </p>
                <p className="text-lg text-zinc-500">
                  You must verify your age to enter.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <button
                  onClick={handleVerify}
                  className="flex-1 skew-btn bg-primary hover:bg-primary-hover text-black font-bold uppercase tracking-wider px-8 py-4 transition-all duration-300 hover:neon-border"
                  data-testid="age-verify-yes-button"
                >
                  <span>I am 18+</span>
                </button>
                <button
                  onClick={() => window.location.href = 'https://www.google.com'}
                  className="flex-1 skew-btn bg-transparent border-2 border-primary text-primary font-bold uppercase tracking-wider px-8 py-4 hover:bg-primary/10 transition-all duration-300"
                  data-testid="age-verify-no-button"
                >
                  <span>I am under 18</span>
                </button>
              </div>

              <p className="text-xs text-zinc-600 max-w-lg">
                By entering this site you are agreeing to the Terms of Use and Privacy Policy.
                Products on this site contain nicotine, which is an addictive substance.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}