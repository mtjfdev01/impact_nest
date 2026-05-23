import { motion } from 'framer-motion'
import { Building2, CreditCard, Activity, Star } from 'lucide-react'

const stats = [
  { value: '50+', label: 'NGOs Served', icon: <Building2 size={20} /> },
  { value: '4', label: 'Payment Gateways', icon: <CreditCard size={20} /> },
  { value: '99.9%', label: 'Uptime', icon: <Activity size={20} /> },
  { value: '5 Star', label: 'Support', icon: <Star size={20} /> },
]

export default function StatsBar() {
  return (
    <section className="bg-[#0D1B2A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-11 h-11 rounded-xl bg-[#1B6CA8]/20 flex items-center justify-center text-[#1B6CA8] flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <p className="font-display font-800 text-3xl text-white">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
