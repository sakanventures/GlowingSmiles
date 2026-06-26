import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Office Location & Hours | Glowing Smiles Dental – Troy, MI',
  description:
    'Find Glowing Smiles Dental at 1755 W Big Beaver Rd, Troy, MI 48084. Office hours, directions, phone and email contact for Dr. Jassal\'s dental practice.',
}

const hours = [
  { day: 'Monday',    time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Tuesday',   time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Wednesday', time: 'Closed',             open: false },
  { day: 'Thursday',  time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Friday',    time: '9:00 AM – 4:00 PM',  open: true },
  { day: 'Saturday',  time: '9:00 AM – 4:00 PM',  open: true },
  { day: 'Sunday',    time: 'Closed',             open: false },
]

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    value: '1755 W Big Beaver Rd, Troy, MI 48084',
    href: 'https://maps.google.com/?q=1755+W+Big+Beaver+Rd+Troy+MI+48084',
    linkLabel: 'Get Directions',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(248) 643-7530',
    href: 'tel:2486437530',
    linkLabel: 'Call Now',
  },
  {
    icon: Phone,
    label: 'Fax',
    value: '248-643-7533',
    href: null,
    linkLabel: null,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'glowingsmilesdental@gmail.com',
    href: 'mailto:glowingsmilesdental@gmail.com',
    linkLabel: 'Send Email',
  },
]

const nearbyAreas = [
  'Rochester Hills', 'Birmingham', 'Bloomfield Hills',
  'Sterling Heights', 'Royal Oak', 'Clawson',
  'Pontiac', 'Farmington Hills',
]

export default function OfficePage() {
  // Get today's day name to highlight current hours
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <>
      {/* Page header */}
      <section className="bg-[#1A2332] text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white/70">Office</span>
          </nav>
          <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">Find Us</p>
          <h1 className="font-serif text-4xl md:text-5xl text-balance">Location &amp; Hours</h1>
          <p className="mt-4 text-white/60 text-lg max-w-2xl leading-relaxed">
            Conveniently located in Troy, MI — serving Rochester Hills, Birmingham, Bloomfield Hills, and the greater Oakland County area.
          </p>
        </div>
      </section>

      {/* Map + Hours */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-start">

            {/* Map embed */}
            <div>
              <h2 className="font-serif text-2xl text-[#1A2332] mb-5">Our Location</h2>
              <div className="rounded-2xl overflow-hidden border border-[#D4E5E4] shadow-sm aspect-[4/3]">
                <iframe
                  title="Glowing Smiles Dental location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2943.6!2d-83.1510!3d42.5631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824c3b2a7c3e5c5%3A0x1234567890abcdef!2s1755%20W%20Big%20Beaver%20Rd%2C%20Troy%2C%20MI%2048084!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.google.com/?q=1755+W+Big+Beaver+Rd+Troy+MI+48084"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm text-[#1BA8A0] font-medium hover:text-[#137D77] transition-colors"
              >
                <MapPin size={14} />
                Open in Google Maps
              </a>
            </div>

            {/* Hours table */}
            <div>
              <h2 className="font-serif text-2xl text-[#1A2332] mb-5">Hours of Operation</h2>
              <div className="rounded-2xl border border-[#D4E5E4] overflow-hidden">
                {hours.map(({ day, time, open }, i) => {
                  const isToday = day === today
                  return (
                    <div
                      key={day}
                      className={`flex items-center justify-between px-5 py-4 ${
                        i < hours.length - 1 ? 'border-b border-[#D4E5E4]' : ''
                      } ${isToday ? 'bg-[#E6F7F6]' : 'bg-white'}`}
                    >
                      <div className="flex items-center gap-3">
                        {isToday && (
                          <span className="w-2 h-2 rounded-full bg-[#1BA8A0] shrink-0" aria-hidden="true" />
                        )}
                        <span className={`text-sm font-medium ${isToday ? 'text-[#1BA8A0]' : 'text-[#1A2332]'}`}>
                          {day}
                          {isToday && <span className="ml-2 text-xs text-[#1BA8A0]/70">(Today)</span>}
                        </span>
                      </div>
                      <span className={`text-sm ${open ? 'text-[#1A2332]' : 'text-[#5A7070]'}`}>
                        {time}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact details */}
      <section className="py-20 bg-[#F7FAFA]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Reach Us</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">Contact Information</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactDetails.map(({ icon: Icon, label, value, href, linkLabel }) => (
              <div key={label} className="bg-white rounded-2xl p-6 border border-[#D4E5E4] flex flex-col gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center">
                  <Icon size={18} className="text-[#1BA8A0]" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#5A7070] uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-sm text-[#1A2332] font-medium">{value}</p>
                </div>
                {href && linkLabel && (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-xs font-semibold text-[#1BA8A0] hover:text-[#137D77] transition-colors"
                  >
                    {linkLabel} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby areas */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Service Area</p>
            <h2 className="font-serif text-2xl text-[#1A2332]">Proudly Serving These Communities</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {nearbyAreas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 rounded-full bg-[#F7FAFA] border border-[#D4E5E4] text-sm text-[#1A2332] font-medium"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1BA8A0] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-white mb-4 text-balance">Ready to Visit Us?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Book your appointment online or give us a call. We look forward to seeing you.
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
