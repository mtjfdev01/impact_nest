import { motion } from 'framer-motion'
import { Heart, Target, Lightbulb, Users, Globe, Award } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import CTABanner from '../components/sections/CTABanner'

const values = [
  {
    icon: <Heart size={22} />,
    title: 'Mission First',
    desc: 'We only work with nonprofits and social-impact organizations. Your mission drives every design decision we make.',
  },
  {
    icon: <Target size={22} />,
    title: 'Results Focused',
    desc: 'We measure success by donor growth, hours saved, and fundraising outcomes — not just deliverables.',
  },
  {
    icon: <Lightbulb size={22} />,
    title: 'Innovation for Good',
    desc: 'We bring enterprise-grade technology to the nonprofit sector at prices organizations can actually afford.',
  },
  {
    icon: <Users size={22} />,
    title: 'Partnership Mindset',
    desc: 'We\'re not just vendors — we\'re long-term partners in your digital journey, available when you need us.',
  },
]

const team = [
  { name: 'Coming Soon', role: 'Founder & CEO', initials: 'FS' },
  { name: 'Coming Soon', role: 'Lead Developer', initials: 'LD' },
  { name: 'Coming Soon', role: 'UX Designer', initials: 'UX' },
  { name: 'Coming Soon', role: 'NGO Consultant', initials: 'NC' },
]

export default function About() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#0D1B2A] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4CAF50]/8 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge color="green" className="mb-4">About ImpactNest</Badge>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-white mb-5">
              We exist to amplify impact
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              ImpactNest was founded on one belief: that every NGO — regardless of size or budget — deserves world-class digital tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge color="teal" className="mb-4">Our Mission</Badge>
              <h2 className="font-display font-800 text-4xl text-[#0D1B2A] mb-5 leading-tight">
                Democratizing digital for the social sector
              </h2>
              <p className="text-slate-500 leading-relaxed mb-5">
                Across Pakistan and the broader region, thousands of NGOs are doing life-changing work — feeding families, educating children, providing healthcare — but struggling with outdated donor management, manual receipts, and websites that don't reflect the scale of their impact.
              </p>
              <p className="text-slate-500 leading-relaxed mb-5">
                ImpactNest was built to change that. We believe technology should be an amplifier for social good, not a barrier to it.
              </p>
              <div className="flex items-center gap-4 p-5 bg-[#F4F9FF] rounded-2xl border border-[#1B6CA8]/10">
                <Globe size={28} className="text-[#1B6CA8] flex-shrink-0" />
                <p className="text-sm text-slate-600 italic">
                  "Our goal is for every NGO we work with to raise more, spend less time on admin, and connect more meaningfully with their donors."
                </p>
              </div>
            </motion.div>
            <ImagePlaceholder label="Our Mission" variant="hero" aspectRatio="aspect-square" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-[#F4F9FF]">
        <div className="container-max">
          <SectionHeading
            tag="Our Story"
            title="Born out of a real problem"
            subtitle="We saw firsthand how much time NGO teams spent on spreadsheets, manual receipts, and broken donation flows. So we built the solution we wished existed."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { year: '2021', event: 'Founded after seeing a major NGO lose 30% of online donations to a broken payment form.' },
              { year: '2022', event: 'Launched our first DMS with Zakat and Sadqa support for 10 pilot organizations.' },
              { year: '2024', event: '50+ NGOs onboarded, 4 payment gateways integrated, WhatsApp campaign engine live.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <p className="font-display font-800 text-4xl text-[#1B6CA8] mb-3">{item.year}</p>
                <p className="text-slate-500 leading-relaxed text-sm">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading tag="Our Values" title="What drives everything we do" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                className="p-6 rounded-2xl bg-[#F4F9FF] border border-[#1B6CA8]/10 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-11 h-11 rounded-xl bg-[#1B6CA8]/10 flex items-center justify-center text-[#1B6CA8] mb-4">
                  {v.icon}
                </div>
                <h3 className="font-display font-700 text-[#0D1B2A] mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[#F4F9FF]">
        <div className="container-max">
          <SectionHeading
            tag="Our Team"
            title="The people behind ImpactNest"
            subtitle="A small, dedicated team of engineers, designers, and NGO sector experts passionate about technology for good."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1B6CA8]/20 to-[#4CAF50]/20 flex items-center justify-center text-[#1B6CA8] font-display font-800 text-xl mx-auto mb-4">
                  {member.initials}
                </div>
                <p className="font-display font-700 text-[#0D1B2A]">{member.name}</p>
                <p className="text-sm text-slate-400 mt-1">{member.role}</p>
                <p className="text-xs text-[#1B6CA8] mt-2 font-display font-500">Photo coming soon</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-sm mt-8">
            <Award className="inline mr-1.5" size={14} /> Team photos coming soon — we're camera shy but digitally bold.
          </p>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}
