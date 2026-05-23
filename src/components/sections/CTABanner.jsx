import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Button from '../ui/Button'

export default function CTABanner() {
  return (
    <section className="bg-[#0D1B2A] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1B6CA8]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4CAF50]/8 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        <motion.p
          className="text-[#4CAF50] font-display font-600 text-sm tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Ready to get started?
        </motion.p>
        <motion.h2
          className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Ready to digitize your NGO?
        </motion.h2>
        <motion.p
          className="text-slate-400 text-lg mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Book a free 30-minute demo and see exactly how ImpactNest can streamline your operations and grow your donor base.
        </motion.p>
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button variant="secondary" size="lg" href="/contact">
            Book a Free Demo <ArrowRight size={18} />
          </Button>
          <Button variant="outline-white" size="lg" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Chat on WhatsApp
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
