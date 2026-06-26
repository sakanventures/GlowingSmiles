import { Clock, Phone, MapPin, CreditCard } from 'lucide-react'

const items = [
  {
    icon: Clock,
    title: 'Flexible Hours',
    body: 'Mon–Tue & Thu 9AM–6:30PM\nFri–Sat 9AM–4PM',
  },
  {
    icon: Phone,
    title: 'Call Anytime',
    body: '(248) 643-7530\nglowingsmilesdental@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Our Location',
    body: '1755 W Big Beaver Rd\nTroy, MI 48084',
  },
  {
    icon: CreditCard,
    title: 'Insurance',
    body: 'Most major dental\ninsurances accepted',
  },
]

export default function TrustStrip() {
  return (
    <section className="bg-white border-y border-border" aria-label="Practice information">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {items.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-start gap-4 py-8 px-6 first:pl-0 last:pr-0">
              <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={18} className="text-[#1BA8A0]" />
              </div>
              <div>
                <div className="font-semibold text-[#1A2332] text-sm">{title}</div>
                <div className="text-[#5A7070] text-xs leading-relaxed mt-0.5 whitespace-pre-line">{body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
