/**
 * FeatureItem component — icon + title + description
 * @param {Object} props
 * @param {React.ReactNode} props.icon
 * @param {string} props.title
 * @param {string} props.description
 * @param {'light'|'dark'} [props.theme]
 * @param {'row'|'column'} [props.layout]
 */
import { motion } from 'framer-motion'

export default function FeatureItem({ icon, title, description, theme = 'light', layout = 'column', index = 0 }) {
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#0D1B2A]'
  const descColor = theme === 'dark' ? 'text-slate-300' : 'text-slate-500'
  const isRow = layout === 'row'

  return (
    <motion.div
      className={`flex ${isRow ? 'flex-row gap-4' : 'flex-col gap-4'}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#1B6CA8]/10 flex items-center justify-center text-[#1B6CA8]">
        {icon}
      </div>
      <div>
        <h3 className={`font-display font-700 text-lg mb-1.5 ${titleColor}`}>{title}</h3>
        <p className={`text-sm leading-relaxed ${descColor}`}>{description}</p>
      </div>
    </motion.div>
  )
}
