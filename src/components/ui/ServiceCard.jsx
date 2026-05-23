/**
 * ServiceCard component
 * @param {Object} props
 * @param {React.ReactNode} props.icon
 * @param {string} props.title
 * @param {string} props.description
 * @param {string[]} props.features
 * @param {string} [props.badge]
 * @param {number} [props.index]
 */
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ icon, title, description, features = [], badge, index = 0, href = '/services' }) {
  return (
    <motion.div
      className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:border-[#1B6CA8]/20 transition-all duration-400 flex flex-col gap-6 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B6CA8]/0 to-[#4CAF50]/0 group-hover:from-[#1B6CA8]/3 group-hover:to-[#4CAF50]/3 transition-all duration-500 rounded-3xl" />

      {badge && (
        <span className="absolute top-6 right-6 bg-[#4CAF50]/10 text-[#388E3C] border border-[#4CAF50]/20 text-xs font-display font-600 px-3 py-1 rounded-full">
          {badge}
        </span>
      )}

      <div className="w-14 h-14 rounded-2xl bg-[#1B6CA8]/10 group-hover:bg-[#1B6CA8]/20 transition-colors flex items-center justify-center text-[#1B6CA8]">
        {icon}
      </div>

      <div>
        <h3 className="font-display font-800 text-2xl text-[#0D1B2A] mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{description}</p>
      </div>

      {features.length > 0 && (
        <ul className="flex flex-col gap-2">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
              <CheckCircle2 size={15} className="text-[#4CAF50] flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      )}

      <Link
        to={href}
        className="inline-flex items-center gap-2 text-[#1B6CA8] font-display font-600 text-sm group-hover:gap-3 transition-all mt-auto"
      >
        Learn more <ArrowRight size={15} />
      </Link>
    </motion.div>
  )
}
