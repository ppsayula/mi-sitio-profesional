'use client'

import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'

export function useAuth() {
  const {
    user,
    session,
    isLoading,
    error,
    login,
    register,
    logout,
    checkSession,
    clearError
  } = useAuthStore()

  // Check session on mount
  useEffect(() => {
    checkSession()
  }, [checkSession])

  return {
    user,
    session,
    isLoading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    clearError
  }
}
