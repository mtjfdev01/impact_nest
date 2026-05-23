import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import Badge from '../ui/Badge'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#F4F9FF]">
      {/* Animated background mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#1B6CA8]/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4CAF50]/8 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#1B6CA8]/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1B6CA8" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge color="teal" className="mb-6">
                <Sparkles size={12} /> Trusted by 50+ NGOs Worldwide
              </Badge>
            </motion.div>

            <motion.h1
              className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl leading-[1.08] text-[#0D1B2A] mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Digital Tools{' '}
              <span className="relative">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1B6CA8] to-[#2980B9]">Built</span>
              </span>{' '}
              for{' '}
              <span className="relative inline-block">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4CAF50] to-[#388E3C]">Impact</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  <path d="M0 6 Q50 0 100 4 Q150 8 200 2" stroke="#4CAF50" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              className="text-slate-500 text-lg leading-relaxed mb-10 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              ImpactNest helps NGOs and nonprofits build powerful websites and donor management systems — so you can focus on your mission, not your technology.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button variant="primary" size="lg" href="/services">
                See Our Work <ArrowRight size={18} />
              </Button>
              <Button variant="outline" size="lg" href="/contact">
                <Play size={16} className="fill-[#1B6CA8]" /> Get a Free Demo
              </Button>
            </motion.div>

            <motion.div
              className="flex items-center gap-6 mt-12 pt-8 border-t border-slate-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex -space-x-2">
                {['A', 'F', 'Z', 'R'].map((letter, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-display font-700" style={{ background: i % 2 === 0 ? '#1B6CA8' : '#4CAF50' }}>
                    {letter}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-display font-700 text-[#0D1B2A]">50+ NGOs trust us</p>
                <p className="text-xs text-slate-400">across Pakistan & beyond</p>
              </div>
            </motion.div>
          </div>

          {/* Right: hero image placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <ImagePlaceholder
                label="Hero Dashboard Preview"
                variant="hero"
                aspectRatio="aspect-[4/3]"
                className="w-full shadow-2xl shadow-[#1B6CA8]/15"
              />
              {/* Floating stat card */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-slate-100"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
              >
                <p className="text-2xl font-display font-800 text-[#1B6CA8]">₨2.4M+</p>
                <p className="text-xs text-slate-400 font-body">Donations processed</p>
              </motion.div>
              <motion.div
                className="absolute -top-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-xl border border-slate-100"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 }}
              >
                <p className="text-2xl font-display font-800 text-[#4CAF50]">99.9%</p>
                <p className="text-xs text-slate-400 font-body">Uptime guaranteed</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
