import { createClient } from '@/lib/supabase/server'

export const ADMIN_EMAIL = 'sheikhali3302@gmail.com'

export type Profile = {
  id: string
  email: string | null
  name: string | null
  avatar: string | null
  role: string
  subscription_tier: string
  banned: boolean
  created_at: string
}

/**
 * Returns the authenticated user and their profile row, or nulls if not signed in.
 */
export async function getCurrentProfile(): Promise<{
  user: { id: string; email?: string } | null
  profile: Profile | null
}> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { user: null, profile: null }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return { user, profile: profile as Profile | null }
}

export function isAdmin(profile: Profile | null, email?: string | null) {
  return profile?.role === 'admin' || email === ADMIN_EMAIL
}
