import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../ui/TestimonialCard'

const testimonials = [
  {
    quote: 'ImpactNest transformed how we manage our donors. The DMS handles everything — Zakat tracking, receipts, WhatsApp thank-yous — it\'s saved us 20+ hours a month.',
    name: 'Ahmed Raza',
    role: 'Executive Director',
    org: 'Al-Khidmat Foundation',
    rating: 5,
  },
  {
    quote: 'Our donation page now looks world-class. Within the first month after launch, online donations increased by 65%. The team was professional and responsive throughout.',
    name: 'Fatima Siddiqui',
    role: 'Fundraising Manager',
    org: 'Shaukat Khanum Memorial',
    rating: 5,
  },
  {
    quote: 'The recurring donor feature alone justified the investment. Our monthly giving program grew from 30 to 200+ donors in three months. Exceptional product.',
    name: 'Zubair Hassan',
    role: 'Operations Head',
    org: 'Edhi Foundation Partner',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          tag="Client Stories"
          title="Trusted by mission-driven organizations"
          subtitle="NGO leaders share how ImpactNest has transformed their digital operations and donor relationships."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
