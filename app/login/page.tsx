import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = {
  title: 'Sign in — Lingo',
  description:
    'Sign in or create your Lingo account to start translating any language in real time.',
  alternates: { canonical: '/login' },
}

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center px-4 py-16">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, color-mix(in oklch, var(--primary) 18%, transparent), transparent)',
        }}
        aria-hidden="true"
      />
      <AuthForm />
    </main>
  )
}
