'use client'

import { useState, type FormEvent } from 'react'
import { Send, CheckCircle } from 'lucide-react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Simulate submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#1A2332]" aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left copy */}
          <div>
            <p className="text-[#4DD9D0] text-sm font-semibold tracking-widest uppercase mb-3">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-3xl sm:text-4xl text-white text-balance mb-5"
            >
              Book Your Appointment Today
            </h2>
            <p className="text-white/60 leading-relaxed mb-8">
              Ready to take the next step toward a healthier, more confident smile? Fill out
              the form and our team will reach out to confirm your appointment within one business day.
            </p>

            <div className="space-y-4">
              {[
                'New & returning patients welcome',
                'Most dental insurances accepted',
                'Flexible weekday & Saturday hours',
                'Emergency appointments available',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1BA8A0]/20 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#1BA8A0]" />
                  </div>
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-8">
                <CheckCircle size={48} className="text-[#1BA8A0] mb-4" />
                <h3 className="font-bold text-[#1A2332] text-xl mb-2">Message Sent!</h3>
                <p className="text-[#5A7070] text-sm leading-relaxed">
                  Thank you for reaching out. Our team will contact you within one business day to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-bold text-[#1A2332] text-lg mb-6">Request an Appointment</h3>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="cf-name" className="block text-xs font-semibold text-[#1A2332] mb-1.5 uppercase tracking-wide">
                      Full Name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#F7FAFA] text-[#1A2332] text-sm placeholder:text-[#5A7070]/60 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0] focus:border-[#1BA8A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="cf-email" className="block text-xs font-semibold text-[#1A2332] mb-1.5 uppercase tracking-wide">
                      Email Address <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#F7FAFA] text-[#1A2332] text-sm placeholder:text-[#5A7070]/60 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0] focus:border-[#1BA8A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="cf-phone" className="block text-xs font-semibold text-[#1A2332] mb-1.5 uppercase tracking-wide">
                      Phone Number <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(XXX) XXX-XXXX"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#F7FAFA] text-[#1A2332] text-sm placeholder:text-[#5A7070]/60 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0] focus:border-[#1BA8A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="cf-service" className="block text-xs font-semibold text-[#1A2332] mb-1.5 uppercase tracking-wide">
                      Service of Interest
                    </label>
                    <select
                      id="cf-service"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#F7FAFA] text-[#1A2332] text-sm focus:outline-none focus:ring-2 focus:ring-[#1BA8A0] focus:border-[#1BA8A0] transition-colors"
                    >
                      <option value="">Select a service...</option>
                      <option>Cleaning &amp; Exam</option>
                      <option>Teeth Whitening</option>
                      <option>Clear Aligners</option>
                      <option>Root Canal Treatment</option>
                      <option>Dental Implants</option>
                      <option>Crowns &amp; Bridgework</option>
                      <option>Porcelain Veneers</option>
                      <option>Emergency Dentistry</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cf-notes" className="block text-xs font-semibold text-[#1A2332] mb-1.5 uppercase tracking-wide">
                      Notes to the Doctor
                    </label>
                    <textarea
                      id="cf-notes"
                      rows={3}
                      placeholder="Any concerns, questions, or special requests..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#F7FAFA] text-[#1A2332] text-sm placeholder:text-[#5A7070]/60 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0] focus:border-[#1BA8A0] transition-colors resize-none"
                    />
                  </div>
                </div>

                <p className="text-[#5A7070] text-xs mt-4 mb-5 leading-relaxed">
                  Please do not submit any Protected Health Information (PHI). By submitting you consent to receive follow-up communications from our practice.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1BA8A0] text-white font-semibold hover:bg-[#137D77] disabled:opacity-60 transition-colors"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                  {loading ? 'Sending…' : 'Request Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
