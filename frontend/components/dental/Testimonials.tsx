import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Sarah M.',
    rating: 5,
    date: 'March 2025',
    text: 'I looooooove this office, dentist and assistant(s)! I came into the office feeling anxious and afraid. When I left the office I honestly felt like a completely different person. Dr. Jassal and her team are absolutely wonderful!',
  },
  {
    name: 'James K.',
    rating: 5,
    date: 'January 2025',
    text: 'Dr. Jassal is the best dentist I have ever had. She is thorough, gentle, and genuinely cares about her patients. The office is clean and modern, and the staff are always friendly. Highly recommend!',
  },
  {
    name: 'Priya R.',
    rating: 5,
    date: 'November 2024',
    text: 'I had my first root canal here and I was terrified. Dr. Jassal was so calm and reassuring throughout the whole procedure. I felt no pain at all. The entire team made me feel comfortable and taken care of.',
  },
  {
    name: 'David T.',
    rating: 5,
    date: 'September 2024',
    text: 'Brought my whole family here and we all love it. The kids actually look forward to going to the dentist now. Dr. Jassal has a gift for making people feel at ease. Great practice!',
  },
  {
    name: 'Michelle L.',
    rating: 5,
    date: 'August 2024',
    text: 'Finally found a dentist I truly trust. Dr. Jassal is honest, never recommends unnecessary procedures, and always explains everything clearly. The office runs on time and the staff are incredibly kind.',
  },
  {
    name: 'Robert A.',
    rating: 5,
    date: 'June 2024',
    text: 'Had an emergency on a Friday afternoon and they got me in right away. Fixed the issue quickly and professionally. So grateful this practice exists in Troy. Will not go anywhere else.',
  },
]

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#F7FAFA]" aria-labelledby="testimonials-heading">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#1BA8A0] text-sm font-semibold tracking-widest uppercase mb-3">
            Patient Stories
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl sm:text-4xl text-[#1A2332] text-balance"
          >
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <StarRow count={5} />
            <span className="text-[#5A7070] text-sm">4.9 average · 100+ Google reviews</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, rating, date, text }) => (
            <blockquote
              key={name}
              className="bg-white rounded-2xl p-6 border border-border flex flex-col gap-4"
            >
              <StarRow count={rating} />
              <p className="text-[#1A2332] text-sm leading-relaxed flex-1">&ldquo;{text}&rdquo;</p>
              <footer className="flex items-center justify-between pt-2 border-t border-border">
                <div>
                  <div className="font-semibold text-[#1A2332] text-sm">{name}</div>
                  <div className="text-[#5A7070] text-xs">{date}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#E6F7F6] flex items-center justify-center text-[#1BA8A0] font-bold text-sm">
                  {name.charAt(0)}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
