import { Globe, HeartHandshake } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from '../ui/ServiceCard'

const services = [
  {
    icon: <Globe size={26} />,
    title: 'NGO Websites',
    description: 'Beautiful, fast, and SEO-optimized websites tailored for nonprofits. Showcase your mission, campaigns, and impact with a digital presence that builds donor trust.',
    features: [
      'Custom design aligned with your brand',
      'Campaign & donation landing pages',
      'Mobile-first, lightning-fast performance',
      'Multilingual support (English, Urdu)',
      'CMS for easy content management',
    ],
    href: '/services',
  },
  {
    icon: <HeartHandshake size={26} />,
    title: 'Donor Management System',
    description: 'A complete DMS built specifically for Pakistani and international NGOs — manage donors, campaigns, receipts, and payments all in one powerful platform.',
    features: [
      'Individual & corporate donor profiles',
      'Online & offline donation tracking',
      'Stripe, PayFast, Meezan Bank & Blinq',
      'WhatsApp & Email payment links',
      'Fundraising dashboard & reports',
    ],
    badge: 'Most Popular',
    href: '/services',
  },
]

export default function ServicesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          tag="What We Build"
          title="Everything your NGO needs to thrive online"
          subtitle="From your first web presence to a full donor management platform — we've got you covered."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
