/**
 * SectionHeading component
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.tag]
 * @param {'left'|'center'|'right'} [props.align]
 * @param {'light'|'dark'} [props.theme]
 */
import { motion } from 'framer-motion'
import Badge from './Badge'

export default function SectionHeading({ title, subtitle, tag, align = 'center', theme = 'light', className = '' }) {
  const alignCls = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[align]

  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#0D1B2A]'
  const subtitleColor = theme === 'dark' ? 'text-slate-300' : 'text-slate-500'

  return (
    <motion.div
      className={`flex flex-col gap-3 mb-12 ${alignCls} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {tag && <Badge color={theme === 'dark' ? 'teal' : 'teal'}>{tag}</Badge>}
      <h2 className={`font-display font-800 text-3xl sm:text-4xl lg:text-5xl leading-tight ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
