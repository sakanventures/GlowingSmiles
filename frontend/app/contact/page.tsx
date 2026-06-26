import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-react'
import ContactPageForm from '@/components/dental/ContactPageForm'

export const metadata: Metadata = {
  title: 'Contact Us | Glowing Smiles Dental – Troy, MI',
  description:
    'Contact Glowing Smiles Dental in Troy, MI. Book an appointment, ask a question, or request information. Call (248) 643-7530 or send us a message.',
}

const hours = [
  { day: 'Mon / Tue / Thu', time: '9:00 AM – 6:30 PM' },
  { day: 'Fri / Sat',       time: '9:00 AM – 4:00 PM' },
  { day: 'Wed / Sun',       time: 'Closed' },
]

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#1A2332] text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white/70">Contact Us</span>
          </nav>
          <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl text-balance">Contact Us</h1>
          <p className="mt-4 text-white/60 text-lg max-w-2xl leading-relaxed">
            Have a question or ready to book your appointment? We would love to hear from you. Fill out the form below or reach us directly.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="font-serif text-2xl text-[#1A2332] mb-6">Send Us a Message</h2>
              <ContactPageForm />
            </div>

            {/* Sidebar info */}
            <aside className="lg:col-span-2 space-y-6">
              {/* Address */}
              <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-[#D4E5E4]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A2332] text-sm mb-1">Our Office</p>
                    <p className="text-[#5A7070] text-sm">1755 W Big Beaver Rd</p>
                    <p className="text-[#5A7070] text-sm">Troy, MI 48084</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=1755+W+Big+Beaver+Rd+Troy+MI+48084"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-lg border border-[#D4E5E4] text-sm text-[#1BA8A0] font-medium hover:bg-[#E6F7F6] transition-colors"
                >
                  Get Directions
                </a>
              </div>

              {/* Phone */}
              <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-[#D4E5E4]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A2332] text-sm mb-0.5">Call Us</p>
                    <a href="tel:2486437530" className="text-[#1BA8A0] text-sm font-semibold hover:text-[#137D77] transition-colors">
                      (248) 643-7530
                    </a>
                  </div>
                </div>
                <a
                  href="tel:2486437530"
                  className="block w-full text-center py-2.5 rounded-lg bg-[#1BA8A0] text-white text-sm font-semibold hover:bg-[#137D77] transition-colors"
                >
                  Call Now
                </a>
              </div>

              {/* Email */}
              <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-[#D4E5E4]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A2332] text-sm mb-0.5">Email</p>
                    <a
                      href="mailto:glowingsmilesdental@gmail.com"
                      className="text-[#1BA8A0] text-xs font-medium hover:text-[#137D77] transition-colors break-all"
                    >
                      glowingsmilesdental@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-[#D4E5E4]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-[#1BA8A0]" />
                  </div>
                  <p className="font-bold text-[#1A2332] text-sm">Office Hours</p>
                </div>
                <div className="space-y-2.5">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-[#5A7070]">{day}</span>
                      <span className="text-[#1A2332] font-medium">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
