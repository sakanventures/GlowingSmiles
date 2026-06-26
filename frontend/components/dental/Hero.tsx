import { Calendar, Star, Shield } from 'lucide-react'

const BOOK_URL = 'https://bookit.dentrixascend.com/v1/view/organization/3892/index.html#/perspectives/3'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#1A2332] overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/placeholder.svg?height=800&width=1400"
          alt=""
          role="presentation"
          className="w-full h-full object-cover opacity-20"
        />
        {/* Subtle teal overlay wash */}
        <div className="absolute inset-0 bg-[#1BA8A0]/10" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1BA8A0]/20 border border-[#1BA8A0]/30 text-[#4DD9D0] text-xs font-semibold tracking-wider uppercase mb-6">
              <Star size={10} fill="currentColor" />
              Troy, MI&apos;s Trusted Dental Practice
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] text-balance mb-6">
              A Healthy Mouth{' '}
              <span className="text-[#4DD9D0]">Makes Your</span>{' '}
              Face Glow
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
              Dr. Kulbir (Nikki) Jassal and her team provide ethical, caring dentistry
              for the whole family — from routine cleanings to advanced cosmetic procedures.
            </p>

            {/* Trust chips */}
            <div className="flex flex-wrap gap-3 mb-10">
              {['15+ Years Experience', 'Same-Day Emergency Care', 'Most Insurances Accepted'].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-sm text-white/70 bg-white/10 px-3 py-1.5 rounded-full"
                >
                  <Shield size={12} className="text-[#1BA8A0]" />
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1BA8A0] text-white font-semibold hover:bg-[#137D77] transition-colors"
              >
                <Calendar size={16} />
                Book an Appointment
              </a>
              <a
                href="/services"
                className="inline-flex items-center px-6 py-3.5 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                View Services
              </a>
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {[
              { value: '15+', label: 'Years of Experience', sub: 'Serving Troy & Metro Detroit' },
              { value: '4.9★', label: 'Patient Rating', sub: 'Based on Google Reviews' },
              { value: '14', label: 'Services Offered', sub: 'General to Cosmetic' },
              { value: '6', label: 'Days a Week', sub: 'Mon–Sat Availability' },
            ].map(({ value, label, sub }) => (
              <div
                key={label}
                className="bg-white/8 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="text-3xl font-bold text-[#4DD9D0] mb-1">{value}</div>
                <div className="text-white font-semibold text-sm">{label}</div>
                <div className="text-white/50 text-xs mt-1">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
