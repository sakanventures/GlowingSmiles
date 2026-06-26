import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import ServicesAccordion from '@/components/dental/ServicesAccordion'

export const metadata: Metadata = {
  title: 'Dental Services | Glowing Smiles Dental – Troy, MI',
  description:
    'Comprehensive dental services in Troy, MI — cleanings, implants, veneers, root canals, teeth whitening, clear aligners and more. Call (248) 643-7530.',
}

const categories = [
  {
    title: 'Preventive & General',
    services: [
      {
        name: 'Cleanings & Oral Exams',
        summary: 'Your foundation for lifelong oral health.',
        detail:
          'Regular cleanings remove tartar buildup that brushing alone cannot eliminate. We also perform a comprehensive exam to catch problems early — including oral cancer screenings — before they require costly treatment.',
      },
      {
        name: 'Tooth Decay Prevention',
        summary: 'Protecting teeth before problems start.',
        detail:
          'We use sealants, fluoride treatments, and personalized hygiene coaching to help patients of all ages maintain cavity-free smiles. Prevention is always more comfortable and affordable than restoration.',
      },
      {
        name: 'Oral Cancer Screenings',
        summary: 'Early detection saves lives.',
        detail:
          'As part of every routine exam, Dr. Jassal checks for early signs of oral cancer. Early detection dramatically improves outcomes, which is why we screen every patient at every visit.',
      },
      {
        name: 'Emergency Dentistry',
        summary: 'Same-day care when you need it most.',
        detail:
          'Dental emergencies — broken teeth, severe toothaches, lost fillings — don\'t wait. Contact us and we will do our best to get you in the same day to relieve pain and protect your smile.',
      },
    ],
  },
  {
    title: 'Restorative',
    services: [
      {
        name: 'Fillings',
        summary: 'Tooth-colored fillings that blend seamlessly.',
        detail:
          'If you have never had a cavity, congratulations! If you have, you are not alone — about 78% of us have had at least one by adulthood. We use composite resin fillings that match your natural tooth color for a discreet, durable repair.',
      },
      {
        name: 'Crowns & Bridgework',
        summary: 'Full coverage protection for damaged or missing teeth.',
        detail:
          'A dental crown (or "cap") fits over a weakened tooth, restoring its shape, size, and strength. Bridges span a gap left by one or more missing teeth by anchoring to adjacent crowns, restoring both function and appearance.',
      },
      {
        name: 'Root Canal Treatment',
        summary: 'Relieve pain and save your natural tooth.',
        detail:
          'Root canal treatment — also called endodontics — treats the inside of a tooth when the pulp becomes infected or inflamed. Dr. Jassal is particularly skilled at performing root canals on both front and back teeth, with a focus on minimizing discomfort.',
      },
      {
        name: 'Extractions',
        summary: 'Comfortable, gentle tooth removal when necessary.',
        detail:
          'When a tooth is too damaged to save, extraction is the right choice. We prioritize patient comfort throughout the process and can discuss tooth replacement options — including implants — at the same appointment.',
      },
      {
        name: 'Removable Dentures',
        summary: 'Full and partial dentures to restore your smile.',
        detail:
          'We provide both full and partial removable dentures, custom-fitted for comfort and a natural appearance. Dentures restore the ability to eat, speak, and smile confidently.',
      },
    ],
  },
  {
    title: 'Cosmetic',
    services: [
      {
        name: 'Teeth Whitening',
        summary: 'A brighter smile — in-office or at home.',
        detail:
          'We offer both in-office professional whitening for dramatic same-day results and custom take-home trays for gradual brightening at your own pace. Both options are safe, effective, and supervised by Dr. Jassal.',
      },
      {
        name: 'Porcelain Veneers',
        summary: 'Transform your smile with ultra-thin porcelain shells.',
        detail:
          'Veneers are thin shells of porcelain bonded to the front surface of teeth to correct chips, stains, gaps, and minor misalignment. They are one of the most transformative cosmetic treatments available, and Dr. Jassal is passionate about delivering natural-looking results.',
      },
      {
        name: 'Cosmetic Bonding',
        summary: 'Quick, affordable repairs for chipped or gapped teeth.',
        detail:
          'Dental bonding applies a tooth-colored composite resin directly to the tooth to repair chips, cracks, or gaps. It is typically completed in a single visit and requires little to no removal of natural tooth structure.',
      },
      {
        name: 'Clear Aligners',
        summary: 'Straighter teeth without traditional braces.',
        detail:
          'Clear aligner therapy (compatible with Invisalign and similar systems) uses a series of custom, removable trays to gradually shift teeth into alignment. They are virtually invisible and can be removed for eating and brushing — ideal for teens and adults.',
      },
    ],
  },
]

const insuranceLogos = [
  'Delta Dental', 'Aetna', 'Blue Cross Blue Shield', 'Cigna',
  'Guardian', 'MetLife', 'United Concordia', 'Humana',
]

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#1A2332] text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white/70">Services</span>
          </nav>
          <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
          <h1 className="font-serif text-4xl md:text-5xl text-balance">Dental Services</h1>
          <p className="mt-4 text-white/60 text-lg max-w-2xl leading-relaxed">
            Comprehensive general, restorative, and cosmetic dental care — all under one roof in Troy, MI. Dr. Jassal and her team are here to keep your smile healthy and glowing.
          </p>
        </div>
      </section>

      {/* Accordion services */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <ServicesAccordion categories={categories} />
        </div>
      </section>

      {/* Insurance */}
      <section className="py-20 bg-[#F7FAFA]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Coverage</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">Insurances We Accept</h2>
            <p className="mt-4 text-[#5A7070] max-w-lg mx-auto">
              We accept most major dental insurance plans. Please contact us if you have questions about your specific coverage.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {insuranceLogos.map((ins) => (
              <div
                key={ins}
                className="bg-white rounded-xl border border-[#D4E5E4] px-4 py-5 flex items-center justify-center text-center"
              >
                <p className="text-sm font-semibold text-[#1A2332]">{ins}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#5A7070] mt-6">
            Don&apos;t see yours?{' '}
            <Link href="/contact" className="text-[#1BA8A0] hover:text-[#137D77] font-medium transition-colors">
              Contact us
            </Link>{' '}
            — we likely accept it.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1BA8A0] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-white mb-4 text-balance">Ready to Get Started?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Book an appointment with Dr. Jassal today and take the first step toward a healthier, more confident smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-white text-[#1BA8A0] font-semibold text-sm hover:bg-[#E6F7F6] transition-colors"
            >
              Book an Appointment
            </Link>
            <a
              href="tel:2486437530"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg border border-white/50 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Call (248) 643-7530
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
