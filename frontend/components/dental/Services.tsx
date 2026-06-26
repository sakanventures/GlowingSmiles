const services = [
  {
    title: 'Cleanings & Exams',
    description: 'Comprehensive oral exams and professional cleanings to keep your smile healthy year-round.',
    icon: '🦷',
    category: 'Preventive',
  },
  {
    title: 'Clear Aligners',
    description: 'Straighten your teeth discreetly with Invisalign-style clear aligner therapy.',
    icon: '✨',
    category: 'Orthodontic',
  },
  {
    title: 'Teeth Whitening',
    description: 'In-office and at-home whitening treatments for a brighter, more confident smile.',
    icon: '🌟',
    category: 'Cosmetic',
  },
  {
    title: 'Crowns & Bridgework',
    description: 'Custom porcelain crowns and bridges that restore strength and natural aesthetics.',
    icon: '👑',
    category: 'Restorative',
  },
  {
    title: 'Root Canal Treatment',
    description: 'Expert endodontic care to relieve pain and save your natural tooth whenever possible.',
    icon: '🛡',
    category: 'Restorative',
  },
  {
    title: 'Dental Implants',
    description: 'Permanent titanium implants that look, feel, and function like natural teeth.',
    icon: '⚙',
    category: 'Restorative',
  },
  {
    title: 'Porcelain Veneers',
    description: 'Ultra-thin veneers bonded to teeth to correct shape, color, and alignment.',
    icon: '💎',
    category: 'Cosmetic',
  },
  {
    title: 'Emergency Dentistry',
    description: 'Prompt care for tooth pain, broken teeth, and other urgent dental situations.',
    icon: '🚑',
    category: 'Emergency',
  },
  {
    title: 'Cosmetic Bonding',
    description: 'Tooth-colored resin applied to repair chips, cracks, and minor imperfections.',
    icon: '🔧',
    category: 'Cosmetic',
  },
  {
    title: 'Removable Dentures',
    description: 'Full and partial dentures custom-crafted for comfort, fit, and natural appearance.',
    icon: '🦴',
    category: 'Restorative',
  },
  {
    title: 'Oral Cancer Screening',
    description: 'Routine screenings for early detection of oral abnormalities and cancer.',
    icon: '🔬',
    category: 'Preventive',
  },
  {
    title: 'Tooth-Colored Fillings',
    description: 'Mercury-free composite fillings that blend seamlessly with your natural enamel.',
    icon: '🌿',
    category: 'Restorative',
  },
]

const categoryColors: Record<string, string> = {
  Preventive:   'bg-[#E6F7F6] text-[#137D77]',
  Cosmetic:     'bg-purple-50 text-purple-700',
  Restorative:  'bg-blue-50 text-blue-700',
  Orthodontic:  'bg-amber-50 text-amber-700',
  Emergency:    'bg-red-50 text-red-700',
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#F7FAFA]" aria-labelledby="services-heading">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">
            What We Offer
          </p>
          <h2
            id="services-heading"
            className="font-serif text-3xl sm:text-4xl text-[#1A2332] text-balance"
          >
            Comprehensive Dental Services
          </h2>
          <p className="text-[#5A7070] mt-4 max-w-xl mx-auto leading-relaxed">
            From your first check-up to full smile makeovers, we offer everything your family needs under one roof.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ title, description, icon, category }) => (
            <article
              key={title}
              className="bg-white rounded-2xl p-6 border border-border hover:border-[#1BA8A0]/40 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#E6F7F6] flex items-center justify-center text-xl group-hover:bg-[#1BA8A0] transition-colors">
                  <span role="img" aria-hidden="true">{icon}</span>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[category]}`}>
                  {category}
                </span>
              </div>
              <h3 className="font-semibold text-[#1A2332] mb-2">{title}</h3>
              <p className="text-[#5A7070] text-sm leading-relaxed">{description}</p>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#5A7070] text-sm mb-4">
            We accept most major dental insurances. Have questions about coverage?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-[#1BA8A0] text-white font-semibold text-sm hover:bg-[#137D77] transition-colors"
          >
            Ask About Your Insurance
          </a>
        </div>
      </div>
    </section>
  )
}
