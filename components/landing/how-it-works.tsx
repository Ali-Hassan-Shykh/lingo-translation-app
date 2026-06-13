import { Bluetooth, Mic, Languages, Volume2 } from 'lucide-react'

const steps = [
  {
    icon: Bluetooth,
    title: 'Connect your earbuds',
    desc: 'Pair any Bluetooth headphones — Lingo detects them automatically.',
  },
  {
    icon: Mic,
    title: 'Speak naturally',
    desc: 'Your voice is captured live with the browser-native speech engine.',
  },
  {
    icon: Languages,
    title: 'AI translates instantly',
    desc: 'Groq-powered AI converts your words in under half a second.',
  },
  {
    icon: Volume2,
    title: 'Hear it back',
    desc: 'The translation plays straight into your earbuds in any language.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
            How Lingo works
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            From your voice to a translated reply in four seamless steps.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan/40 bg-card font-heading text-sm font-bold text-cyan">
                  {i + 1}
                </span>
                <s.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
