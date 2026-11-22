import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const hasSupabaseConfig = Boolean(url && key)
export const supabase = hasSupabaseConfig ? createClient(url!, key!) : null

export type Category = { id: string; name: string; slug: string; icon: string; description: string }
export type Project = {
  id: string; name: string; slug: string; short_description: string; full_description: string
  category_id: string | null; project_type: string; icon_url: string | null; website_url: string | null
  apk_path: string | null; apk_version: string | null; apk_size: number | null; features: string[]
  screenshots: string[]; changelog: string; is_featured: boolean; is_published: boolean; downloads: number
  release_date: string | null; created_at: string; updated_at: string
  categories?: Category | null
}

export const imagePath = (value?: string | null) => {
  if (!value) return null
  if (/^https?:\/\//i.test(value)) return value
  return supabase?.storage.from('app-files').getPublicUrl(value).data.publicUrl ?? null
}
