/**
 * Button component
 * @param {Object} props
 * @param {'primary'|'secondary'|'outline'|'ghost'} props.variant
 * @param {'sm'|'md'|'lg'} props.size
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {Function} [props.onClick]
 * @param {string} [props.href]
 * @param {boolean} [props.fullWidth]
 */
import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-[#1B6CA8] hover:bg-[#145A8C] text-white shadow-lg shadow-[#1B6CA8]/25 hover:shadow-[#1B6CA8]/40',
  secondary: 'bg-[#4CAF50] hover:bg-[#388E3C] text-white shadow-lg shadow-[#4CAF50]/25 hover:shadow-[#4CAF50]/40',
  outline: 'border-2 border-[#1B6CA8] text-[#1B6CA8] hover:bg-[#1B6CA8] hover:text-white',
  ghost: 'text-[#1B6CA8] hover:bg-[#1B6CA8]/10',
  'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-[#0D1B2A]',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  onClick,
  href,
  fullWidth = false,
  type = 'button',
  target,
  rel,
}) {
  const base = `inline-flex items-center justify-center gap-2 font-display font-600 rounded-xl transition-all duration-200 cursor-pointer ${fullWidth ? 'w-full' : ''}`
  const cls = `${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={cls}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cls}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}
