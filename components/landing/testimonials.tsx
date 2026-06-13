import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'I closed a deal in Tokyo without speaking a word of Japanese. Lingo translated the whole meeting straight into my earbuds.',
    name: 'Marcus Reed',
    role: 'Sales Director',
  },
  {
    quote:
      'As an exchange student, lectures used to be overwhelming. Now I record and translate them instantly. Total game changer.',
    name: 'Amara Okafor',
    role: 'Graduate Student',
  },
  {
    quote:
      'We use Lingo across our support team. The conversation history and exports keep everyone aligned across five languages.',
    name: 'Sofia Marin',
    role: 'Operations Lead',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
            Loved by people who speak the world
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="glass border-border/60 p-7">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-foreground/90">
                “{t.quote}”
              </p>
              <div className="mt-6">
                <p className="font-heading text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
