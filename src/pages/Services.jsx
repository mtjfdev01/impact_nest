import { motion } from 'framer-motion'
import {
  Globe, HeartHandshake, CheckCircle2, Users, Building2, RotateCcw,
  Download, Wifi, WifiOff, Receipt, CreditCard, Webhook, MapPin,
  Calendar, Mail, MessageCircle, ShieldCheck, BarChart3, FileText,
  Smartphone, Layers, ArrowRight
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import CTABanner from '../components/sections/CTABanner'

const dmsFeatures = [
  { icon: <Users size={18} />, label: 'Individual & Corporate Donors', desc: 'Maintain rich profiles for all donor types with full history.' },
  { icon: <Smartphone size={18} />, label: 'Donor Portal', desc: 'Self-service portal for donors to view their history and download receipts.' },
  { icon: <ShieldCheck size={18} />, label: 'Staff Assignment & RBAC', desc: 'Role-based access control with department-level permissions.' },
  { icon: <RotateCcw size={18} />, label: 'Recurring Donors', desc: 'Set up automated monthly/quarterly giving schedules.' },
  { icon: <Download size={18} />, label: 'CSV Export', desc: 'Export any data set — donors, donations, reports — with one click.' },
  { icon: <Wifi size={18} />, label: 'Online Donations', desc: 'Accept card, bank transfer and digital wallet payments online.' },
  { icon: <WifiOff size={18} />, label: 'Offline Donations', desc: 'Record cash, cheque, and bank deposits offline with full audit trail.' },
  { icon: <HeartHandshake size={18} />, label: 'Zakat / Sadqa / Custom Types', desc: 'Define any donation category — Zakat, Sadqa, Fitrana, or custom labels.' },
  { icon: <CreditCard size={18} />, label: 'Cash / Bank / Cheque / In-Kind', desc: 'Track every payment mode with automatic reconciliation.' },
  { icon: <Receipt size={18} />, label: 'Automated Receipts', desc: 'Generate and email branded PDF receipts automatically.' },
  { icon: <Building2 size={18} />, label: 'Stripe / PayFast / Meezan / Blinq', desc: 'Four payment gateways covering local and international donors.' },
  { icon: <Webhook size={18} />, label: 'Webhooks', desc: 'Integrate with your existing tools via real-time webhook events.' },
  { icon: <MapPin size={18} />, label: 'Donation Boxes & Route Tracking', desc: 'Manage field collection boxes and track volunteer routes.' },
  { icon: <Calendar size={18} />, label: 'Campaigns / Events / Surveys', desc: 'Run fundraising campaigns, events, and donor surveys.' },
  { icon: <Users size={18} />, label: 'Volunteer Management', desc: 'Register, assign, and track volunteers across programs.' },
  { icon: <Mail size={18} />, label: 'Email & WhatsApp Campaigns', desc: 'Send payment links, thank-yous, and campaigns via Email or WhatsApp.' },
  { icon: <Layers size={18} />, label: 'Donor Progress Tracking', desc: 'Let donors see the real impact of their giving in real time.' },
  { icon: <HeartHandshake size={18} />, label: 'Qurbani Workflows', desc: 'Manage Qurbani orders, animals, and distribution tracking.' },
  { icon: <MapPin size={18} />, label: 'Geographic Master Data', desc: 'Built-in Pakistan province/district/tehsil hierarchy for reporting.' },
  { icon: <BarChart3 size={18} />, label: 'Fundraising Dashboard', desc: 'Real-time overview of campaigns, goals, and donor trends.' },
  { icon: <FileText size={18} />, label: 'Donation Reporting', desc: 'Powerful filtering and export for compliance and board reports.' },
]

const websiteFeatures = [
  'Custom design aligned with your brand identity',
  'Fully responsive — mobile, tablet, desktop',
  'Campaign & donation landing pages',
  'Integrated donation buttons & forms',
  'Multilingual support (English & Urdu)',
  'CMS for team to manage content easily',
  'SEO-optimized structure and metadata',
  'Blazing-fast performance (Core Web Vitals)',
  'SSL, security headers, and uptime monitoring',
  'Integration with ImpactNest DMS',
]

function FeatureGrid({ features }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((f, i) => (
        <motion.div
          key={i}
          className="flex gap-3 p-4 rounded-xl bg-white border border-slate-100 hover:border-[#1B6CA8]/30 hover:shadow-md transition-all"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
        >
          <div className="w-8 h-8 rounded-lg bg-[#1B6CA8]/10 flex items-center justify-center text-[#1B6CA8] flex-shrink-0 mt-0.5">
            {f.icon}
          </div>
          <div>
            <p className="font-display font-700 text-sm text-[#0D1B2A]">{f.label}</p>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{f.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Services() {
  return (
    <div className="pt-20">
      {/* Page header */}
      <section className="bg-[#0D1B2A] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#1B6CA8]/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge color="teal" className="mb-4">Our Services</Badge>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-white mb-5">
              What We Build for NGOs
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Two focused products designed to solve the real digital challenges facing nonprofits today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* NGO Websites */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <Badge color="teal" className="mb-4">
                <Globe size={12} /> Service 01
              </Badge>
              <h2 className="font-display font-800 text-4xl sm:text-5xl text-[#0D1B2A] mb-5">
                NGO Websites
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                Your website is often a donor's first impression of your organization. We build purpose-driven websites that inspire trust, drive donations, and tell your story compellingly — without you needing any technical knowledge to maintain it.
              </p>
              <ul className="flex flex-col gap-3 mb-8">
                {websiteFeatures.map((f, i) => (
                  <motion.li
                    key={i}
                    className="flex items-center gap-3 text-slate-600 text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <CheckCircle2 size={16} className="text-[#4CAF50] flex-shrink-0" />
                    {f}
                  </motion.li>
                ))}
              </ul>
              <Button variant="primary" size="lg" href="/contact">
                Get a Website Quote <ArrowRight size={18} />
              </Button>
            </div>
            <ImagePlaceholder label="Website Preview" variant="hero" aspectRatio="aspect-[4/3]" className="sticky top-28 shadow-2xl shadow-[#1B6CA8]/10" />
          </div>
        </div>
      </section>

      {/* DMS */}
      <section className="section-padding bg-[#F4F9FF]">
        <div className="container-max">
          <div className="text-center mb-4">
            <Badge color="green">
              <HeartHandshake size={12} /> Service 02
            </Badge>
          </div>
          <SectionHeading
            title="Donor Management System"
            subtitle="A full-featured DMS purpose-built for NGOs in Pakistan and beyond — covering every workflow from Zakat to Qurbani, from cash to Stripe."
          />

          <FeatureGrid features={dmsFeatures} />

          <div className="mt-16 bg-[#0D1B2A] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display font-800 text-2xl text-white mb-2">See the DMS in action</h3>
              <p className="text-slate-400">Book a free 30-minute demo — no commitment required.</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Button variant="secondary" size="lg" href="/contact">
                Book Free Demo
              </Button>
              <Button variant="outline-white" size="lg" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} /> WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}
