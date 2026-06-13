import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    q: 'How fast is the translation?',
    a: 'Lingo uses Groq-hosted AI models to translate speech in under 500 milliseconds, so conversations feel natural and uninterrupted.',
  },
  {
    q: 'Which earbuds are supported?',
    a: 'Any Bluetooth earbuds or headphones work. Lingo connects through the Web Bluetooth API and auto-detects your paired device.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes. The Free tier includes one hour of translation per day, 10 languages, and 20 saved conversations — no credit card required.',
  },
  {
    q: 'Can I record and translate lectures?',
    a: 'Lecture recording is available on Pro (2 GB storage) and Ultra (unlimited). Recordings are auto-transcribed and translated, and can be exported as MP3 or TXT.',
  },
  {
    q: 'How is my data protected?',
    a: 'All data is secured with row-level security, encrypted in transit over HTTPS, and only ever accessible to you. We never sell your conversations.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <Accordion className="mt-10">
          {faqs.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-heading text-base">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
