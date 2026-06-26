'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

export default function ContactPageForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-[#E6F7F6] rounded-2xl border border-[#1BA8A0]/30">
        <CheckCircle size={48} className="text-[#1BA8A0] mb-4" />
        <h3 className="font-serif text-2xl text-[#1A2332] mb-2">Message Sent!</h3>
        <p className="text-[#5A7070] max-w-sm">
          Thank you for reaching out. A member of our team will get back to you shortly. You can also call us directly at{' '}
          <a href="tel:2486437530" className="text-[#1BA8A0] font-semibold">
            (248) 643-7530
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name + Email */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#1A2332] mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded-xl border border-[#D4E5E4] bg-white text-[#1A2332] text-sm placeholder:text-[#5A7070]/50 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0]/40 focus:border-[#1BA8A0] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1A2332] mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            className="w-full px-4 py-3 rounded-xl border border-[#D4E5E4] bg-white text-[#1A2332] text-sm placeholder:text-[#5A7070]/50 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0]/40 focus:border-[#1BA8A0] transition-colors"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-[#1A2332] mb-1.5">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="(XXX) XXX-XXXX"
          className="w-full px-4 py-3 rounded-xl border border-[#D4E5E4] bg-white text-[#1A2332] text-sm placeholder:text-[#5A7070]/50 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0]/40 focus:border-[#1BA8A0] transition-colors"
        />
      </div>

      {/* Telehealth interest */}
      <div>
        <label htmlFor="telehealth" className="block text-sm font-medium text-[#1A2332] mb-1.5">
          Interested in Telehealth?
        </label>
        <select
          id="telehealth"
          name="telehealth"
          className="w-full px-4 py-3 rounded-xl border border-[#D4E5E4] bg-white text-[#1A2332] text-sm focus:outline-none focus:ring-2 focus:ring-[#1BA8A0]/40 focus:border-[#1BA8A0] transition-colors appearance-none"
        >
          <option value="">Select an option</option>
          <option value="yes">Yes, I&apos;m interested</option>
          <option value="no">No, I prefer in-office visits</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#1A2332] mb-1.5">
          Notes to the Doctor
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your dental concerns, questions, or anything else you'd like Dr. Jassal to know before your visit..."
          className="w-full px-4 py-3 rounded-xl border border-[#D4E5E4] bg-white text-[#1A2332] text-sm placeholder:text-[#5A7070]/50 focus:outline-none focus:ring-2 focus:ring-[#1BA8A0]/40 focus:border-[#1BA8A0] transition-colors resize-none leading-relaxed"
        />
      </div>

      {/* Disclaimer */}
      <div className="bg-[#F7FAFA] rounded-xl p-4 space-y-2">
        <p className="text-xs text-[#5A7070] leading-relaxed">
          By clicking SUBMIT you consent to receiving SMS messages. Messages and data rates may apply. Message frequency will vary. Reply HELP for assistance. Reply STOP to opt out. We do not share mobile information with third parties for marketing purposes.
        </p>
        <p className="text-xs font-semibold text-[#5A7070]">
          Please do not submit any Protected Health Information (PHI).
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-[#1BA8A0] text-white font-semibold text-sm hover:bg-[#137D77] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Sending...' : 'Submit Message'}
      </button>
    </form>
  )
}
