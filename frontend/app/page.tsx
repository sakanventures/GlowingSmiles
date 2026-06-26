import Hero from '@/components/dental/Hero'
import TrustStrip from '@/components/dental/TrustStrip'
import Services from '@/components/dental/Services'
import About from '@/components/dental/About'
import Testimonials from '@/components/dental/Testimonials'
import VisitUs from '@/components/dental/VisitUs'
import ContactForm from '@/components/dental/ContactForm'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <Testimonials />
      <VisitUs />
      <ContactForm />
    </>
  )
}
