/**
 * Card component with hover effects
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {'default'|'elevated'|'bordered'|'dark'} [props.variant]
 */
import { motion } from 'framer-motion'

const variants = {
  default: 'bg-white border border-slate-100 shadow-sm hover:shadow-xl',
  elevated: 'bg-white shadow-md hover:shadow-2xl',
  bordered: 'bg-white border-2 border-[#1B6CA8]/20 hover:border-[#1B6CA8]/60 hover:shadow-lg',
  dark: 'bg-[#0D1B2A] border border-white/10 hover:border-[#1B6CA8]/50 hover:shadow-xl hover:shadow-[#1B6CA8]/10',
}

export default function Card({ children, className = '', variant = 'default', onClick }) {
  return (
    <motion.div
      className={`rounded-2xl p-6 transition-all duration-300 ${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
