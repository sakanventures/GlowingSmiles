import type { Metadata } from 'next'
import Link from 'next/link'
import { Award, GraduationCap, Heart, Star, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Meet Dr. Jassal | Glowing Smiles Dental – Troy, MI',
  description:
    'Learn about Dr. Kulbir (Nikki) Jassal, DDS — 15+ years of experience in general and cosmetic dentistry. Caring for families in Troy, MI.',
}

const credentials = [
  {
    icon: GraduationCap,
    title: 'University of Detroit Mercy',
    detail: 'Doctor of Dental Surgery (DDS), 2014',
  },
  {
    icon: GraduationCap,
    title: 'BDS Degree – Mumbai, India',
    detail: '9 years of clinical practice before relocating to the US',
  },
  {
    icon: Award,
    title: '15+ Years of Experience',
    detail: 'General & cosmetic dentistry across Michigan',
  },
  {
    icon: Heart,
    title: 'Troy Community Member',
    detail: 'Part of the local Troy community for over 12 years',
  },
]

const specialties = [
  'Root Canal Treatments (Front & Back Teeth)',
  'Complex Tooth Extractions',
  'Dental Crowns & Bridges',
  'Upper/Lower Partial & Full Dentures',
  'Porcelain Veneers',
  'In-Office & At-Home Teeth Whitening',
  'Clear Aligner Therapy (Invisalign)',
  'Cosmetic Bonding',
]

const values = [
  {
    icon: Heart,
    title: 'Ethical Care',
    body: 'Honest, transparent treatment planning — we only recommend what you truly need.',
  },
  {
    icon: Star,
    title: 'Patient-First Approach',
    body: 'Every patient receives individualized attention and a comfortable, anxiety-free experience.',
  },
  {
    icon: Award,
    title: 'Continuing Education',
    body: 'Dr. Jassal stays current with the latest dental techniques and technology.',
  },
]

export default function StaffPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#1A2332] text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white/70">Staff</span>
          </nav>
          <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">Our Team</p>
          <h1 className="font-serif text-4xl md:text-5xl text-balance">Meet Dr. Jassal</h1>
          <p className="mt-4 text-white/60 text-lg max-w-xl leading-relaxed">
            All professionals at Glowing Smiles Dental maintain the highest levels of accreditation and pursue ongoing education to stay abreast of the latest trends in dentistry.
          </p>
        </div>
      </section>

      {/* Doctor bio */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* Photo + quick facts */}
            <div className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6">
              <div className="relative">
                <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden bg-[#E6F7F6]">
                  <img
                    src="/placeholder.svg?height=288&width=288"
                    alt="Dr. Kulbir (Nikki) Jassal, DDS"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#1BA8A0] text-white rounded-xl px-4 py-2 shadow-lg">
                  <p className="text-2xl font-bold">15+</p>
                  <p className="text-xs text-white/80">Years Experience</p>
                </div>
              </div>

              <div className="bg-[#F7FAFA] rounded-2xl p-6 w-full">
                <h2 className="font-bold text-[#1A2332] text-lg mb-1">Dr. Kulbir (Nikki) Jassal</h2>
                <p className="text-[#1BA8A0] text-sm font-semibold mb-4">Doctor of Dental Surgery, DDS</p>
                <div className="space-y-3">
                  {credentials.map(({ icon: Icon, title, detail }) => (
                    <div key={title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#E6F7F6] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={15} className="text-[#1BA8A0]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1A2332]">{title}</p>
                        <p className="text-xs text-[#5A7070] mt-0.5">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Full bio */}
            <div className="lg:col-span-3 space-y-6 text-[#1A2332]/80 leading-relaxed">
              <p>
                With over 15 years of experience in the oral healthcare field, Dr. Jassal has tremendous experience and passion to offer to her patients. Her care approach is based on ethical, honest and caring dentistry that has a very positive impact on the community she lives in.
              </p>
              <p>
                Dr. Jassal&apos;s educational journey in dentistry started in India where she completed her BDS degree. She practiced dentistry in Mumbai, India for 9 years before she moved to the United States. She graduated from the{' '}
                <a
                  href="https://dental.udmercy.edu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1BA8A0] hover:text-[#137D77] underline underline-offset-2 transition-colors"
                >
                  University of Detroit Mercy School of Dentistry
                </a>{' '}
                with a DDS degree in 2014. Since then she has been practicing General and Cosmetic Dentistry in Michigan in various practices in Redford, Southfield and Pontiac as an associate. The ownership opportunity at Glowing Smiles Dental gives her the opportunity to provide an end-to-end exceptional patient experience.
              </p>
              <p>
                Dr. Jassal and her family have been part of the local Troy community for the past 12 years. After work she enjoys spending time with her husband and two children, a boy and a girl. Her interests include travelling, learning about different cultures, learning new languages, eating healthy and listening to music.
              </p>
              <p>
                Dr. Jassal is deft, comfortable and passionate about performing complex dental procedures including root canals on front and back teeth and has been doing various endodontic procedures successfully for many years. She is an expert in doing complex dental procedures like tooth extractions, crowns, upper/lower partials and full dentures. Apart from relieving patients&apos; pain, she also enjoys doing cosmetic dentistry like veneers and in-office and at-home Teeth Whitening to see her patients&apos; smiles glow.
              </p>
              <p className="font-semibold text-[#1A2332]">
                With her experience and passion you are guaranteed to be in good hands to get comprehensive dental procedures done under one roof!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-20 bg-[#F7FAFA]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Expertise</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">Areas of Specialty</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {specialties.map((s) => (
              <div
                key={s}
                className="bg-white rounded-xl px-5 py-4 flex items-center gap-3 border border-[#D4E5E4] hover:border-[#1BA8A0] hover:shadow-sm transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-[#1BA8A0] shrink-0" />
                <p className="text-sm text-[#1A2332] font-medium">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Philosophy</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">Our Care Commitments</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="text-center px-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E6F7F6] flex items-center justify-center mx-auto mb-5">
                  <Icon size={24} className="text-[#1BA8A0]" />
                </div>
                <h3 className="font-bold text-[#1A2332] text-lg mb-2">{title}</h3>
                <p className="text-[#5A7070] text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1BA8A0] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-white mb-4 text-balance">Ready to Meet Dr. Jassal?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Book your appointment today and experience the Glowing Smiles difference — compassionate, comprehensive dentistry in Troy, MI.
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
