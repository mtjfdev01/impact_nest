import HeroSection from '../components/sections/HeroSection'
import StatsBar from '../components/sections/StatsBar'
import ServicesSection from '../components/sections/ServicesSection'
import WhySection from '../components/sections/WhySection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTABanner from '../components/sections/CTABanner'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <WhySection />
      <TestimonialsSection />
      <CTABanner />
    </>
  )
}
