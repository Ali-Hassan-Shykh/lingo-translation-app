import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { pricingTiers } from '@/lib/pricing'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <section id="pricing" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Start free. Upgrade when you need more power.
          </p>
        </div>
        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.id}
              className={cn(
                'glass relative p-7',
                tier.highlight
                  ? 'border-cyan/60 ring-1 ring-cyan/30'
                  : 'border-border/60',
              )}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan px-3 py-1 text-xs font-bold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3
                className={cn(
                  'font-heading text-xl font-bold',
                  tier.id === 'pro' && 'text-cyan',
                  tier.id === 'ultra' && 'text-gold',
                )}
              >
                {tier.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {tier.tagline}
              </p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-extrabold">
                  ${tier.price}
                </span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <Button
                render={
                  <Link href="/login">
                    {tier.price === 0
                      ? 'Get started'
                      : `Upgrade to ${tier.name}`}
                  </Link>
                }
                nativeButton={false}
                className="mt-6 w-full"
                variant={tier.highlight ? 'default' : 'outline'}
              />
              <ul className="mt-7 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
