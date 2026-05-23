import { motion } from 'framer-motion'
import { ShieldCheck, Zap, HeartHandshake, Headphones } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import FeatureItem from '../ui/FeatureItem'

const features = [
  {
    icon: <HeartHandshake size={22} />,
    title: 'Built for NGOs, By Design',
    description: 'We understand the unique challenges nonprofits face — from Zakat workflows to local payment gateways. Every feature is purpose-built for your world.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Fast Implementation',
    description: 'Most clients are live within 2–4 weeks. We handle setup, training, and onboarding so your team can hit the ground running.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Secure & Compliant',
    description: 'Your donor data is protected with enterprise-grade security. SSL, encrypted storage, and role-based access ensure total peace of mind.',
  },
  {
    icon: <Headphones size={22} />,
    title: 'Dedicated 5-Star Support',
    description: 'We don\'t disappear after launch. Get ongoing WhatsApp support, training sessions, and regular platform updates included in your plan.',
  },
]

export default function WhySection() {
  return (
    <section className="section-padding bg-[#F4F9FF]">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              tag="Why ImpactNest"
              title="Technology that works as hard as your team"
              subtitle="We combine sector expertise with modern engineering to deliver tools that genuinely move the needle for NGOs."
              align="left"
            />
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <FeatureItem key={i} {...feature} index={i} />
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative layout */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-40 rounded-2xl bg-gradient-to-br from-[#1B6CA8]/15 to-[#1B6CA8]/5 flex items-center justify-center">
                  <div className="text-center px-4">
                    <p className="font-display font-800 text-4xl text-[#1B6CA8]">50+</p>
                    <p className="text-sm text-slate-500 mt-1">NGOs Served</p>
                  </div>
                </div>
                <div className="h-52 rounded-2xl bg-gradient-to-br from-[#4CAF50]/15 to-[#4CAF50]/5 flex items-center justify-center">
                  <div className="text-center px-4">
                    <p className="font-display font-800 text-4xl text-[#388E3C]">4</p>
                    <p className="text-sm text-slate-500 mt-1">Payment Gateways</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="h-52 rounded-2xl bg-gradient-to-br from-[#0D1B2A]/8 to-[#1B6CA8]/8 flex items-center justify-center">
                  <div className="text-center px-4">
                    <p className="font-display font-800 text-4xl text-[#0D1B2A]">2–4</p>
                    <p className="text-sm text-slate-500 mt-1">Weeks to Launch</p>
                  </div>
                </div>
                <div className="h-40 rounded-2xl bg-gradient-to-br from-[#1B6CA8]/10 to-[#4CAF50]/10 flex items-center justify-center">
                  <div className="text-center px-4">
                    <p className="font-display font-800 text-4xl text-[#1B6CA8]">99.9%</p>
                    <p className="text-sm text-slate-500 mt-1">Uptime SLA</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
