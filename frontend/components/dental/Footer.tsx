import Link from 'next/link'

const footerServices = [
  'Cleanings & Exams',
  'Teeth Whitening',
  'Clear Aligners',
  'Dental Implants',
  'Root Canal Treatment',
  'Porcelain Veneers',
]

const footerPractice = [
  { label: 'About Dr. Jassal', href: '/staff' },
  { label: 'Our Services',     href: '/services' },
  { label: 'New Patients',     href: '/new-patients' },
  { label: 'Office & Hours',   href: '/office' },
  { label: 'Specials',         href: '/specials' },
  { label: 'Contact Us',       href: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#111B29] text-white" aria-label="Site footer">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#1BA8A0] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M12 3C9.5 3 7.5 4.5 6.5 6.5C5.5 4.5 3 4 3 7C3 9 4.5 10.5 5 12C5.5 13.5 5.5 16 6 17.5C6.5 19 7.5 21 9 21C10 21 10.5 20 11 18.5C11.5 17 11.5 16 12 16C12.5 16 12.5 17 13 18.5C13.5 20 14 21 15 21C16.5 21 17.5 19 18 17.5C18.5 16 18.5 13.5 19 12C19.5 10.5 21 9 21 7C21 4 18.5 4.5 17.5 6.5C16.5 4.5 14.5 3 12 3Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div>
                <span className="block font-bold text-sm tracking-tight">Glowing Smiles Dental</span>
                <span className="block text-[#4DD9D0] text-xs">Dr. Kulbir (Nikki) Jassal, DDS</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-5">
              Providing ethical, caring, and comprehensive dental services to the Troy, MI community and beyond.
            </p>
            <div className="space-y-1.5">
              <p className="text-white/50 text-xs">1755 W Big Beaver Rd, Troy, MI 48084</p>
              <a href="tel:2486437530" className="block text-white/50 text-xs hover:text-[#4DD9D0] transition-colors">
                (248) 643-7530
              </a>
              <a href="mailto:glowingsmilesdental@gmail.com" className="block text-white/50 text-xs hover:text-[#4DD9D0] transition-colors">
                glowingsmilesdental@gmail.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">Services</h3>
            <ul className="space-y-2">
              {footerServices.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-white/60 text-sm hover:text-[#4DD9D0] transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">Practice</h3>
            <ul className="space-y-2">
              {footerPractice.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/60 text-sm hover:text-[#4DD9D0] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            &copy; {year} Glowing Smiles Dental. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            1755 W Big Beaver Rd, Troy, MI 48084
          </p>
        </div>
      </div>
    </footer>
  )
}
