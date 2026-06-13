import Link from 'next/link'
import { ArrowRight, Bluetooth, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParticleBackground } from '@/components/particle-background'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <ParticleBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-cyan" />
          AI translation in under 500ms
        </span>
        <h1 className="text-balance font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Break every language barrier,{' '}
          <span className="text-cyan text-glow-cyan">instantly</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Lingo connects to your Bluetooth earbuds and translates speech in
          real time. Speak naturally, hear any language back — powered by
          lightning-fast AI.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            size="lg"
            className="group w-full sm:w-auto"
          >
            Start translating free
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            render={<a href="#how" />}
            nativeButton={false}
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            <Bluetooth className="mr-1 h-4 w-4 text-cyan" />
            See how it works
          </Button>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          No credit card required · 1 hour free translation every day
        </p>
      </div>
    </section>
  )
}
