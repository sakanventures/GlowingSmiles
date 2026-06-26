import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Check, Phone, Tag } from 'lucide-react'

export const metadata: Metadata = {
  title: 'New Patient Specials | Glowing Smiles Dental – Troy, MI',
  description:
    'Take advantage of our new patient offers at Glowing Smiles Dental in Troy, MI. $60 limited exam, 30% off cash patients, and a free whitening kit with in-office whitening.',
}

const BOOK_URL =
  'https://bookit.dentrixascend.com/v1/view/organization/3892/index.html#/perspectives/3'

const offers = [
  {
    tag: 'Most Popular',
    title: '$60 Limited Exam',
    subtitle: 'New Patient Problem-Focused Visit',
    description:
      'A focused exam and single X-ray for new patients experiencing a specific concern — an affordable way to get answers fast without committing to a full appointment.',
    perks: [
      'Problem-focused limited exam',
      'Single diagnostic X-ray included',
      'Meet Dr. Jassal before a full visit',
      'Valid for new patients only',
    ],
    highlight: true,
  },
  {
    tag: 'No Insurance? No Problem',
    title: '30% Off',
    subtitle: 'All Treatments for New Cash Patients',
    description:
      'No dental insurance? We believe quality care should still be accessible. New cash-pay patients receive 30% off any treatment at their first visit.',
    perks: [
      'Applies to any dental treatment',
      'No insurance required',
      'Discount applied at checkout',
      'Valid for new patients only',
    ],
    highlight: false,
  },
  {
    tag: 'Brighten Your Smile',
    title: 'Free Take-Home Whitening Kit',
    subtitle: 'With In-Office Teeth Whitening',
    description:
      'Schedule an in-office whitening session and leave with a complimentary take-home whitening kit to maintain your results between visits.',
    perks: [
      'Professional in-office whitening',
      'Custom take-home kit included',
      'Long-lasting results',
      'Cosmetic upgrade at no extra cost',
    ],
    highlight: false,
  },
]

export default function SpecialsPage() {
  return (
    <main>
      {/* Page hero */}
      <section className="bg-[#1A2332] py-16 md:py-24" aria-label="Specials hero">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1BA8A0]/20 border border-[#1BA8A0]/30 text-[#4DD9D0] text-xs font-semibold tracking-wider uppercase mb-6">
            <Tag size={10} />
            Limited-Time Offers
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-white text-balance mb-5">
            New Patient Specials
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xl mx-auto">
            We want to make it easy to experience exceptional dental care. Choose one of our
            exclusive new patient offers — available when you book online or call us directly.
          </p>
          <p className="text-white/40 text-sm mt-4 italic">
            Offers cannot be combined and are available to new patients only.
          </p>
        </div>
      </section>

      {/* Offer cards */}
      <section className="py-16 md:py-24 bg-[#F7FAFA]" aria-label="Special offers">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {offers.map(({ tag, title, subtitle, description, perks, highlight }) => (
              <article
                key={title}
                className={`relative rounded-3xl p-7 flex flex-col h-full border transition-shadow hover:shadow-lg ${
                  highlight
                    ? 'bg-[#1BA8A0] border-[#1BA8A0] text-white shadow-xl scale-[1.02]'
                    : 'bg-white border-border text-[#1A2332]'
                }`}
              >
                {/* Tag */}
                <div
                  className={`inline-flex items-center self-start gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold mb-5 ${
                    highlight
                      ? 'bg-white/20 text-white'
                      : 'bg-[#E6F7F6] text-[#137D77]'
                  }`}
                >
                  <Tag size={10} />
                  {tag}
                </div>

                <div className="mb-2">
                  <div
                    className={`font-serif text-4xl font-bold mb-1 ${
                      highlight ? 'text-white' : 'text-[#1BA8A0]'
                    }`}
                  >
                    {title}
                  </div>
                  <div
                    className={`text-sm font-semibold ${
                      highlight ? 'text-white/80' : 'text-[#1A2332]'
                    }`}
                  >
                    {subtitle}
                  </div>
                </div>

                <p
                  className={`text-sm leading-relaxed mt-3 mb-6 ${
                    highlight ? 'text-white/75' : 'text-[#5A7070]'
                  }`}
                >
                  {description}
                </p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          highlight ? 'bg-white/25' : 'bg-[#E6F7F6]'
                        }`}
                      >
                        <Check
                          size={9}
                          strokeWidth={3}
                          className={highlight ? 'text-white' : 'text-[#1BA8A0]'}
                        />
                      </div>
                      <span className={highlight ? 'text-white/85' : 'text-[#5A7070]'}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-semibold text-sm transition-colors ${
                    highlight
                      ? 'bg-white text-[#1BA8A0] hover:bg-white/90'
                      : 'bg-[#1BA8A0] text-white hover:bg-[#137D77]'
                  }`}
                >
                  <Calendar size={14} />
                  Book This Offer
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fine print + CTA strip */}
      <section className="py-14 bg-white border-t border-border" aria-label="Offer terms">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[#5A7070] text-sm leading-relaxed mb-8">
            Offers are available exclusively to new patients and cannot be combined with each
            other or any other promotion. Offers are valid when booked through our online
            booking system or by calling us directly at{' '}
            <a href="tel:2486437530" className="text-[#1BA8A0] font-semibold hover:underline">
              (248) 643-7530
            </a>
            .
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1BA8A0] text-white font-semibold hover:bg-[#137D77] transition-colors"
            >
              <Calendar size={16} />
              Book Online Now
            </a>
            <a
              href="tel:2486437530"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#1BA8A0] text-[#1BA8A0] font-semibold hover:bg-[#E6F7F6] transition-colors"
            >
              <Phone size={16} />
              Call (248) 643-7530
            </a>
          </div>

          <p className="mt-10 text-[#5A7070] text-sm">
            Not a new patient?{' '}
            <Link href="/contact" className="text-[#1BA8A0] font-semibold hover:underline">
              Contact us
            </Link>{' '}
            — we&apos;d love to help you find the right care.
          </p>
        </div>
      </section>
    </main>
  )
}
