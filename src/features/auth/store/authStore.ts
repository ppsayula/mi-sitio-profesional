'use client'

import { create } from 'zustand'
import { createClient } from '@/lib/supabase/client'
import type { AuthStore, LoginCredentials, RegisterCredentials } from '../types'

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  session: null,
  isLoading: true,
  error: null,

  login: async (credentials: LoginCredentials) => {
    try {
      set({ isLoading: true, error: null })
      const supabase = createClient()

      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      })

      if (error) throw error

      set({
        user: data.user,
        session: data.session,
        isLoading: false
      })
    } catch (error: any) {
      set({
        error: error.message || 'Error al iniciar sesión',
        isLoading: false
      })
      throw error
    }
  },

  register: async (credentials: RegisterCredentials) => {
    try {
      set({ isLoading: true, error: null })

      if (credentials.password !== credentials.confirmPassword) {
        throw new Error('Las contraseñas no coinciden')
      }

      const supabase = createClient()

      const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
      })

      if (error) throw error

      set({
        user: data.user,
        session: data.session,
        isLoading: false
      })
    } catch (error: any) {
      set({
        error: error.message || 'Error al registrarse',
        isLoading: false
      })
      throw error
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true, error: null })
      const supabase = createClient()

      const { error } = await supabase.auth.signOut()

      if (error) throw error

      set({
        user: null,
        session: null,
        isLoading: false
      })
    } catch (error: any) {
      set({
        error: error.message || 'Error al cerrar sesión',
        isLoading: false
      })
      throw error
    }
  },

  checkSession: async () => {
    try {
      set({ isLoading: true })
      const supabase = createClient()

      const { data: { session }, error } = await supabase.auth.getSession()

      if (error) throw error

      set({
        user: session?.user ?? null,
        session,
        isLoading: false
      })
    } catch (error: any) {
      set({
        user: null,
        session: null,
        error: error.message,
        isLoading: false
      })
    }
  },

  clearError: () => set({ error: null }),
}))
