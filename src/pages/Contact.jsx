import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle, MapPin, Send, CheckCircle2 } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' })

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production: send to API
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-16 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="w-16 h-16 rounded-full bg-[#4CAF50]/15 flex items-center justify-center text-[#4CAF50] mb-5">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="font-display font-800 text-2xl text-[#0D1B2A] mb-2">Message received!</h3>
        <p className="text-slate-500 max-w-sm">We'll get back to you within 24 hours. In the meantime, feel free to WhatsApp us for faster support.</p>
        <Button variant="secondary" className="mt-6" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={16} /> Open WhatsApp
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-display font-600 text-[#0D1B2A] mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Ahmed Raza"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0D1B2A] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1B6CA8]/30 focus:border-[#1B6CA8] transition-all text-sm font-body"
          />
        </div>
        <div>
          <label className="block text-sm font-display font-600 text-[#0D1B2A] mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="ahmed@organisation.org"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0D1B2A] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1B6CA8]/30 focus:border-[#1B6CA8] transition-all text-sm font-body"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-display font-600 text-[#0D1B2A] mb-2">Organization Name *</label>
        <input
          type="text"
          name="org"
          required
          value={form.org}
          onChange={handleChange}
          placeholder="Your NGO or Foundation"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0D1B2A] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1B6CA8]/30 focus:border-[#1B6CA8] transition-all text-sm font-body"
        />
      </div>
      <div>
        <label className="block text-sm font-display font-600 text-[#0D1B2A] mb-2">How can we help? *</label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your NGO, what you need, and any specific requirements (e.g. 'We need a website + DMS with Zakat support and Meezan Bank integration')..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0D1B2A] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1B6CA8]/30 focus:border-[#1B6CA8] transition-all text-sm font-body resize-none"
        />
      </div>
      <Button variant="primary" size="lg" type="submit" fullWidth>
        <Send size={16} /> Send Message
      </Button>
    </form>
  )
}

function MapPlaceholder() {
  return (
    <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#1B6CA8]/10 to-[#4CAF50]/8 border border-[#1B6CA8]/15 flex flex-col items-center justify-center gap-2">
      <MapPin size={28} className="text-[#1B6CA8]/40" />
      <p className="text-sm text-[#1B6CA8]/50 font-display font-500">Lahore, Pakistan</p>
      <p className="text-xs text-slate-300">Map coming soon</p>
    </div>
  )
}

const contactMethods = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'hello@impactnest.io',
    href: 'mailto:hello@impactnest.io',
  },
  {
    icon: <MessageCircle size={20} />,
    label: 'WhatsApp',
    value: '+92 300 0000000',
    href: 'https://wa.me/923000000000',
    accent: true,
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Lahore, Pakistan',
    href: null,
  },
]

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#0D1B2A] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B6CA8]/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge color="teal" className="mb-4">Get in Touch</Badge>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-white mb-5">
              Let's talk about your NGO
            </h1>
            <p className="text-slate-400 text-lg">
              Book a free demo, ask us anything, or just say hello. We typically respond within a few hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="section-padding bg-[#F4F9FF]">
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <h2 className="font-display font-800 text-2xl text-[#0D1B2A] mb-2">Contact Information</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Reach us through any channel — we're friendly and quick to respond.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {contactMethods.map((c, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.accent ? 'bg-[#4CAF50]/15 text-[#388E3C]' : 'bg-[#1B6CA8]/10 text-[#1B6CA8]'}`}>
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-display font-600">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="text-sm font-display font-700 text-[#0D1B2A] hover:text-[#1B6CA8] transition-colors">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-sm font-display font-700 text-[#0D1B2A]">{c.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div>
                <p className="text-xs text-slate-400 font-display font-600 mb-3 uppercase tracking-wide">Prefer WhatsApp?</p>
                <Button
                  variant="secondary"
                  size="md"
                  href="https://wa.me/923000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                >
                  <MessageCircle size={18} /> Chat with us on WhatsApp
                </Button>
              </div>

              <MapPlaceholder />
            </div>

            {/* Form */}
            <motion.div
              className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-800 text-2xl text-[#0D1B2A] mb-2">Send us a message</h2>
              <p className="text-slate-400 text-sm mb-8">We'll get back to you within 24 hours.</p>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
