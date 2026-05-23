/**
 * TestimonialCard component
 * @param {Object} props
 * @param {string} props.quote
 * @param {string} props.name
 * @param {string} props.role
 * @param {string} props.org
 * @param {number} [props.rating]
 * @param {number} [props.index]
 */
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function TestimonialCard({ quote, name, role, org, rating = 5, index = 0 }) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex gap-0.5">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={16} className="fill-[#4CAF50] text-[#4CAF50]" />
          ))}
        </div>
        <Quote size={28} className="text-[#1B6CA8]/20" />
      </div>
      <p className="text-slate-600 leading-relaxed text-base italic">"{quote}"</p>
      <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1B6CA8] to-[#4CAF50] flex items-center justify-center text-white font-display font-700 text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-display font-700 text-sm text-[#0D1B2A]">{name}</p>
          <p className="text-xs text-slate-400">{role} · {org}</p>
        </div>
      </div>
    </motion.div>
  )
}
