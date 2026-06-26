import { MapPin, Clock, Phone, Mail } from 'lucide-react'

const hours = [
  { day: 'Monday', time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Tuesday', time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Wednesday', time: 'Closed', open: false },
  { day: 'Thursday', time: '9:00 AM – 6:30 PM', open: true },
  { day: 'Friday', time: '9:00 AM – 4:00 PM', open: true },
  { day: 'Saturday', time: '9:00 AM – 4:00 PM', open: true },
  { day: 'Sunday', time: 'Closed', open: false },
]

export default function VisitUs() {
  return (
    <section id="visit" className="py-20 md:py-28 bg-white" aria-labelledby="visit-heading">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">
            Find Us
          </p>
          <h2
            id="visit-heading"
            className="font-serif text-3xl sm:text-4xl text-[#1A2332] text-balance"
          >
            Visit Our Office
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-border h-80 bg-[#E6F7F6] flex items-center justify-center relative">
            <iframe
              title="Glowing Smiles Dental location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2939.7!2d-83.1521!3d42.5583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824c3a1c5ef0001%3A0x6b1234567890!2s1755+W+Big+Beaver+Rd%2C+Troy%2C+MI+48084!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

          {/* Info cards */}
          <div className="space-y-5">

            {/* Contact details */}
            <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-border">
              <h3 className="font-semibold text-[#1A2332] mb-4">Contact Information</h3>
              <div className="space-y-3">
                <a
                  href="https://maps.google.com/?q=1755+W+Big+Beaver+Rd,+Troy,+MI+48084"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm group"
                >
                  <MapPin size={16} className="text-[#1BA8A0] mt-0.5 shrink-0" />
                  <span className="text-[#5A7070] group-hover:text-[#1BA8A0] transition-colors">
                    1755 W Big Beaver Rd, Troy, MI 48084
                  </span>
                </a>
                <a
                  href="tel:2486437530"
                  className="flex items-center gap-3 text-sm group"
                >
                  <Phone size={16} className="text-[#1BA8A0] shrink-0" />
                  <span className="text-[#5A7070] group-hover:text-[#1BA8A0] transition-colors">
                    (248) 643-7530
                  </span>
                </a>
                <a
                  href="mailto:glowingsmilesdental@gmail.com"
                  className="flex items-center gap-3 text-sm group"
                >
                  <Mail size={16} className="text-[#1BA8A0] shrink-0" />
                  <span className="text-[#5A7070] group-hover:text-[#1BA8A0] transition-colors">
                    glowingsmilesdental@gmail.com
                  </span>
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#F7FAFA] rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-[#1BA8A0]" />
                <h3 className="font-semibold text-[#1A2332]">Hours of Operation</h3>
              </div>
              <div className="space-y-2">
                {hours.map(({ day, time, open }) => (
                  <div
                    key={day}
                    className="flex items-center justify-between text-sm py-1.5 border-b border-border last:border-0"
                  >
                    <span className={`font-medium ${open ? 'text-[#1A2332]' : 'text-[#5A7070]'}`}>
                      {day}
                    </span>
                    <span className={open ? 'text-[#1A2332]' : 'text-[#5A7070] italic'}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
