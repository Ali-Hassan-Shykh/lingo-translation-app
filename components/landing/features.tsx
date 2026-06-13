import {
  Bluetooth,
  Mic,
  History,
  FileStack,
  Bot,
  Radio,
} from 'lucide-react'
import { Card } from '@/components/ui/card'

const features = [
  {
    icon: Mic,
    title: 'Real-time translation',
    desc: 'Speak and hear instant translations through your earbuds with sub-500ms AI processing.',
  },
  {
    icon: Bluetooth,
    title: 'Bluetooth auto-detect',
    desc: 'Pairs automatically with your earbuds and headphones via the Web Bluetooth API.',
  },
  {
    icon: Radio,
    title: 'Conversation & broadcast',
    desc: 'Two-way chat mode for conversations, or one-way broadcast for lectures and talks.',
  },
  {
    icon: FileStack,
    title: 'File converter suite',
    desc: 'Convert between text, images, and documents — OCR, PDF extraction, and AI image generation.',
  },
  {
    icon: History,
    title: 'Conversation history',
    desc: 'Every session is saved automatically. Search, replay, and export to PDF or TXT.',
  },
  {
    icon: Bot,
    title: 'AI assistant',
    desc: 'Ask the built-in AI anything in any language and get answers in your chosen tongue.',
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
            Everything you need to be understood
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            A complete translation toolkit built for travel, business, and
            learning.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="glass border-border/60 p-6 transition-colors hover:border-cyan/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-cyan">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
