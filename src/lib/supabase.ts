import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Debug logging
console.log('Supabase URL:', supabaseUrl)
console.log('Supabase Key exists:', !!supabaseAnonKey)

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Test the connection
supabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    console.error('Supabase connection error:', error)
  } else {
    console.log('Supabase connected successfully')
  }
})

// Types for your database tables
export interface PRDSubmission {
  id?: string
  email: string
  question_1: string // One-line idea
  question_2: string // Who will use it
  question_3: string // Top 3 things it must do
  question_4?: string // Login, payments, integrations
  question_5: string // Main goal
  request_id: string
  created_at?: string
}

export interface WaitlistEmail {
  id?: string
  email: string
  type: 'waitlist' | 'prd_request'
  request_id: string
  created_at?: string
}
