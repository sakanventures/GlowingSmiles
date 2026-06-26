'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

type Service = {
  name: string
  summary: string
  detail: string
}

type Category = {
  title: string
  services: Service[]
}

export default function ServicesAccordion({ categories }: { categories: Category[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null)

  const toggle = (key: string) => setOpenKey(openKey === key ? null : key)

  return (
    <div className="space-y-10">
      {categories.map((cat) => (
        <div key={cat.title}>
          {/* Category label */}
          <div className="flex items-center gap-4 mb-5">
            <h2 className="font-serif text-2xl text-[#1A2332]">{cat.title}</h2>
            <div className="flex-1 h-px bg-[#D4E5E4]" />
          </div>

          {/* Service accordions */}
          <div className="space-y-2">
            {cat.services.map((svc) => {
              const key = `${cat.title}-${svc.name}`
              const isOpen = openKey === key
              return (
                <div
                  key={key}
                  className={`rounded-xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#1BA8A0] bg-[#E6F7F6]/40'
                      : 'border-[#D4E5E4] bg-white hover:border-[#1BA8A0]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(key)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full shrink-0 transition-colors ${isOpen ? 'bg-[#1BA8A0]' : 'bg-[#D4E5E4]'}`} />
                      <div>
                        <p className="font-semibold text-[#1A2332] text-sm">{svc.name}</p>
                        {!isOpen && (
                          <p className="text-[#5A7070] text-xs mt-0.5">{svc.summary}</p>
                        )}
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#1BA8A0] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5">
                      <div className="pl-6 border-l-2 border-[#1BA8A0]">
                        <p className="text-[#5A7070] text-sm leading-relaxed">{svc.detail}</p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
