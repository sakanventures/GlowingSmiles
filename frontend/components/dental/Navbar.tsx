'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'

const BOOK_URL = 'https://bookit.dentrixascend.com/v1/view/organization/3892/index.html#/perspectives/3'

const navLinks = [
  { label: 'Home',         href: '/' },
  { label: 'Staff',        href: '/staff' },
  { label: 'Services',     href: '/services' },
  { label: 'New Patients', href: '/new-patients' },
  { label: 'Office',       href: '/office' },
  { label: 'Specials',     href: '/specials' },
  { label: 'Contact',      href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#137D77] text-white text-sm py-2">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="text-white/80 hidden sm:block">Serving Troy, MI &amp; Surrounding Communities</span>
          <a
            href="tel:2486437530"
            className="flex items-center gap-2 font-semibold tracking-wide hover:text-white/80 transition-colors ml-auto sm:ml-0"
          >
            <Phone size={14} />
            (248) 643-7530
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-full bg-[#1BA8A0] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M12 3C9.5 3 7.5 4.5 6.5 6.5C5.5 4.5 3 4 3 7C3 9 4.5 10.5 5 12C5.5 13.5 5.5 16 6 17.5C6.5 19 7.5 21 9 21C10 21 10.5 20 11 18.5C11.5 17 11.5 16 12 16C12.5 16 12.5 17 13 18.5C13.5 20 14 21 15 21C16.5 21 17.5 19 18 17.5C18.5 16 18.5 13.5 19 12C19.5 10.5 21 9 21 7C21 4 18.5 4.5 17.5 6.5C16.5 4.5 14.5 3 12 3Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="block text-[#1A2332] font-bold text-sm tracking-tight">Glowing Smiles</span>
                <span className="block text-[#1BA8A0] text-xs font-medium tracking-wide uppercase">Dental</span>
              </div>
            </Link>

            {/* Desktop links */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#1BA8A0] border-b-2 border-[#1BA8A0] pb-0.5'
                        : 'text-[#1A2332]/70 hover:text-[#1BA8A0]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#1BA8A0] text-white text-sm font-semibold hover:bg-[#137D77] transition-colors"
              >
                Book Appointment
              </a>
              <button
                className="lg:hidden p-2 rounded-md text-[#1A2332] hover:bg-[#E6F7F6] transition-colors"
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-border bg-white px-6 pb-5 pt-3">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-2.5 text-sm font-medium border-b border-border last:border-0 transition-colors ${
                      isActive ? 'text-[#1BA8A0]' : 'text-[#1A2332]/80 hover:text-[#1BA8A0]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#1BA8A0] text-white text-sm font-semibold hover:bg-[#137D77] transition-colors"
              >
                Book Appointment
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
