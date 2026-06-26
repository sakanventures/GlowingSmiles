import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, ClipboardList, MapPin, CreditCard, Clock, Heart, Users, Sparkles, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'New Patients | Glowing Smiles Dental – Troy, MI',
  description:
    'Everything you need to know before your first visit to Glowing Smiles Dental in Troy, MI. Patient forms, what to expect, insurance info, and more.',
}

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Schedule Your Visit',
    body: 'Call us at (248) 643-7530 or use our online booking form to schedule your first appointment. Our team will confirm your appointment and send you everything you need.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Complete Patient Forms',
    body: 'Patient forms are sent digitally after your appointment is scheduled. Completing them before your visit saves time and ensures Dr. Jassal has all the background information she needs.',
  },
  {
    number: '03',
    icon: MapPin,
    title: 'Find Our Office',
    body: 'We\'re located at 1755 W Big Beaver Rd, Troy, MI 48084. Parking is free and plentiful. Our office is easily accessible from Rochester Hills, Birmingham, and Bloomfield Hills.',
  },
  {
    number: '04',
    icon: Heart,
    title: 'Meet Your Care Team',
    body: 'On your first visit we\'ll gather important background information including your medical history, give you a full tour of our office, and make sure you feel completely comfortable.',
  },
]

const commitments = [
  { icon: Shield, text: 'Honest, transparent treatment planning' },
  { icon: Heart, text: 'Listening to those we are privileged to serve' },
  { icon: Users, text: 'Earn the trust and respect of patients, profession and community' },
  { icon: Sparkles, text: 'Exceed your expectations at every visit' },
  { icon: ClipboardList, text: 'Ensure a creative and compassionate professional environment' },
  { icon: Clock, text: 'Strive for continuous improvement at all levels' },
]

const paymentOptions = [
  {
    title: 'Dental Insurance',
    body: 'We accept most major dental insurance plans. Please call us to verify your specific plan prior to your appointment.',
    icon: Shield,
  },
  {
    title: 'Flexible Payment Plans',
    body: 'We offer flexible payment arrangements to make your dental care accessible. Please ask about our financing options when you schedule.',
    icon: CreditCard,
  },
  {
    title: 'Call for Pricing',
    body: 'For specific pricing on procedures, please call our office directly. We are happy to provide estimates and discuss options.',
    icon: Clock,
  },
]

export default function NewPatientsPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#1A2332] text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white/70">New Patients</span>
          </nav>
          <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">Welcome</p>
          <h1 className="font-serif text-4xl md:text-5xl text-balance">New Patients</h1>
          <p className="mt-4 text-white/60 text-lg max-w-2xl leading-relaxed">
            Your first visit to Glowing Smiles Dental establishes a vital foundation for our relationship. Here is everything you need to know before you arrive.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Your First Visit</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">What to Expect</h2>
            <p className="mt-4 text-[#5A7070] max-w-lg mx-auto">
              Being well-prepared for your appointment ensures Dr. Jassal has all the information she needs to provide the best possible care for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {steps.map(({ number, icon: Icon, title, body }) => (
              <div key={number} className="flex gap-5 p-6 rounded-2xl bg-[#F7FAFA] border border-[#D4E5E4]">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#1BA8A0] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{number}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#1A2332] mb-2">{title}</h3>
                  <p className="text-[#5A7070] text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient forms notice */}
      <section className="py-16 bg-[#E6F7F6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-2xl p-8 shadow-sm border border-[#D4E5E4]">
            <div className="w-16 h-16 rounded-2xl bg-[#1BA8A0] flex items-center justify-center shrink-0">
              <ClipboardList size={28} className="text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-bold text-[#1A2332] text-xl mb-2">Patient Forms</h2>
              <p className="text-[#5A7070] leading-relaxed">
                Patient forms are sent online after your appointment is scheduled. You can also save time at your first visit by contacting our office to request forms in advance.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-lg bg-[#1BA8A0] text-white font-semibold text-sm hover:bg-[#137D77] transition-colors"
            >
              Request Forms
            </Link>
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Our Mission</p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] mb-6 text-balance">
                Working Together for Uncompromising Excellence
              </h2>
              <p className="text-[#5A7070] leading-relaxed mb-6">
                Our practice is working together to realize a shared vision of uncompromising excellence in dentistry. To fulfill this mission, we are committed to:
              </p>
              <ul className="space-y-3">
                {commitments.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#E6F7F6] flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-[#1BA8A0]" />
                    </div>
                    <span className="text-sm text-[#1A2332]">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F7FAFA] rounded-2xl p-8 border border-[#D4E5E4]">
              <h3 className="font-serif text-2xl text-[#1A2332] mb-6">Office Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5A7070] uppercase tracking-wide mb-0.5">Address</p>
                    <p className="text-sm text-[#1A2332]">1755 W Big Beaver Rd</p>
                    <p className="text-sm text-[#1A2332]">Troy, MI 48084</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#E6F7F6] flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5A7070] uppercase tracking-wide mb-0.5">Hours</p>
                    <div className="text-sm text-[#1A2332] space-y-0.5">
                      <p>Mon, Tue, Thu: 9:00 AM – 6:30 PM</p>
                      <p>Fri, Sat: 9:00 AM – 4:00 PM</p>
                      <p className="text-[#5A7070]">Wed & Sun: Closed</p>
                    </div>
                  </div>
                </div>
                <div className="h-px bg-[#D4E5E4]" />
                <a
                  href="tel:2486437530"
                  className="flex items-center gap-3 w-full px-5 py-3.5 rounded-xl bg-[#1BA8A0] text-white font-semibold text-sm hover:bg-[#137D77] transition-colors justify-center"
                >
                  Call (248) 643-7530
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment options */}
      <section className="py-20 bg-[#F7FAFA]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">Billing</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A2332] text-balance">Payment Options</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {paymentOptions.map(({ title, body, icon: Icon }) => (
              <div key={title} className="bg-white rounded-2xl p-7 border border-[#D4E5E4]">
                <div className="w-11 h-11 rounded-xl bg-[#E6F7F6] flex items-center justify-center mb-5">
                  <Icon size={20} className="text-[#1BA8A0]" />
                </div>
                <h3 className="font-bold text-[#1A2332] mb-2">{title}</h3>
                <p className="text-[#5A7070] text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1BA8A0] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-white mb-4 text-balance">Ready for Your First Visit?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            We look forward to welcoming you to the Glowing Smiles family. Book your appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-white text-[#1BA8A0] font-semibold text-sm hover:bg-[#E6F7F6] transition-colors"
            >
              Book an Appointment
            </Link>
            <Link
              href="/office"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg border border-white/50 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
