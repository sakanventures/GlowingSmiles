import { GraduationCap, Heart, Award } from 'lucide-react'

const BOOK_URL = 'https://bookit.dentrixascend.com/v1/view/organization/3892/index.html#/perspectives/3'

const highlights = [
  {
    icon: GraduationCap,
    title: 'University of Detroit Mercy',
    body: 'Doctor of Dental Surgery (DDS), 2014',
  },
  {
    icon: Award,
    title: '15+ Years in Oral Healthcare',
    body: 'Practiced in Mumbai, India and across Michigan including Redford, Southfield, and Pontiac.',
  },
  {
    icon: Heart,
    title: 'Community-Centered Care',
    body: 'Dr. Jassal and her family have been part of the Troy community for 12+ years.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Photo side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-[#E6F7F6]">
              <img
                src="/placeholder.svg?height=600&width=480"
                alt="Dr. Kulbir (Nikki) Jassal, DDS"
                className="w-full h-full object-cover"
              />
              {/* Floating credential card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1BA8A0] flex items-center justify-center shrink-0">
                    <GraduationCap size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1A2332] text-sm">Dr. Kulbir (Nikki) Jassal</div>
                    <div className="text-[#5A7070] text-xs">DDS · University of Detroit Mercy</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent block */}
            <div className="absolute -bottom-6 -right-6 w-36 h-36 rounded-3xl bg-[#1BA8A0] -z-10 hidden lg:block" />
          </div>

          {/* Content side */}
          <div>
            <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">
              Meet the Doctor
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl text-[#1A2332] text-balance mb-5"
            >
              Dr. Kulbir (Nikki) Jassal, DDS
            </h2>
            <p className="text-[#5A7070] leading-relaxed mb-5">
              With over 15 years of experience in oral healthcare, Dr. Jassal brings tremendous
              passion and skill to every patient. Her care approach is grounded in ethical, honest,
              and compassionate dentistry that makes a genuine impact on the community she serves.
            </p>
            <p className="text-[#5A7070] leading-relaxed mb-8">
              Dr. Jassal is deft and comfortable performing complex procedures — from root canals
              and extractions to crowns, partials, full dentures, and in-office teeth whitening.
              She loves working with children and young adults, and genuinely wants to see every
              patient&apos;s smile glow.
            </p>

            {/* Credential highlights */}
            <div className="space-y-4">
              {highlights.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={16} className="text-[#1BA8A0]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1A2332] text-sm">{title}</div>
                    <div className="text-[#5A7070] text-xs leading-relaxed mt-0.5">{body}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-8 px-6 py-3 rounded-xl bg-[#1BA8A0] text-white font-semibold text-sm hover:bg-[#137D77] transition-colors"
            >
              Schedule with Dr. Jassal
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
