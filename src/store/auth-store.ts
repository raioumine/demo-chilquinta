'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import React from 'react'
import type { User } from '@/types'
import { mockUsers } from '@/services/mockData'

// =============================================================
// Auth types
// =============================================================
interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
}

interface AuthContextValue extends AuthState {
  login: (email: string) => Promise<void>
  logout: () => void
  isAdmin: boolean
  isAuthenticated: boolean
}

// =============================================================
// Context
// =============================================================
const AuthContext = createContext<AuthContextValue | null>(null)

// =============================================================
// Provider
// =============================================================
interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: false,
    error: null,
  })

  const login = useCallback(async (email: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Mock login: find user by email
    const user = mockUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    )

    if (!user) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Usuario no encontrado. Verifique su correo electrónico.',
      }))
      return
    }

    setState({ user, isLoading: false, error: null })

    // Persist in sessionStorage for page refreshes
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('auth_user_id', user.id)
    }
  }, [])

  const logout = useCallback(() => {
    setState({ user: null, isLoading: false, error: null })
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('auth_user_id')
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login,
      logout,
      isAdmin: state.user?.is_admin ?? false,
      isAuthenticated: state.user !== null,
    }),
    [state, login, logout]
  )

  return React.createElement(AuthContext.Provider, { value }, children)
}

// =============================================================
// Hook
// =============================================================
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}

// =============================================================
// Helper: restore session on mount (call in layout or top-level)
// =============================================================
export function useRestoreSession() {
  const { login, user } = useAuth()

  // Only restore once
  const [restored, setRestored] = useState(false)

  if (!restored && !user && typeof window !== 'undefined') {
    const savedId = sessionStorage.getItem('auth_user_id')
    if (savedId) {
      const savedUser = mockUsers.find(u => u.id === savedId)
      if (savedUser) {
        login(savedUser.email)
      }
    }
    setRestored(true)
  }
}
