'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import React from 'react'

export type ProfileRole = 'admin' | 'user'

interface ProfileContextValue {
  role: ProfileRole
  isAdmin: boolean
  toggleRole: () => void
  setRole: (role: ProfileRole) => void
}

const STORAGE_KEY = 'chilquinta-profile-role'

function getStoredRole(): ProfileRole {
  if (typeof window === 'undefined') return 'admin'
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'admin' || stored === 'user') return stored
  } catch {
    // localStorage may not be available
  }
  return 'admin'
}

function storeRole(role: ProfileRole) {
  try {
    localStorage.setItem(STORAGE_KEY, role)
  } catch {
    // ignore storage errors
  }
}

export const PROFILE_INFO = {
  admin: {
    name: 'Carolina Vásquez',
    initials: 'CV',
    email: 'carolina.vasquez@chilquinta.cl',
    role: 'Gerente Comercial',
    channel: 'Corporativo' as const,
    color: 'blue',
  },
  user: {
    name: 'Carlos Muñoz',
    initials: 'CM',
    email: 'carlos.munoz@chilquinta.cl',
    role: 'Ejecutivo Residencial',
    channel: 'Residencial' as const,
    color: 'cyan',
  },
} as const

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<ProfileRole>('admin')
  const [hydrated, setHydrated] = useState(false)

  // On mount, read the persisted role from localStorage
  useEffect(() => {
    setRoleState(getStoredRole())
    setHydrated(true)
  }, [])

  const toggleRole = useCallback(() => {
    setRoleState((prev) => {
      const next = prev === 'admin' ? 'user' : 'admin'
      storeRole(next)
      return next
    })
  }, [])

  const setRole = useCallback((r: ProfileRole) => {
    storeRole(r)
    setRoleState(r)
  }, [])

  const value = useMemo<ProfileContextValue>(
    () => ({
      role,
      isAdmin: role === 'admin',
      toggleRole,
      setRole,
    }),
    [role, toggleRole, setRole]
  )

  // Avoid rendering children until hydrated to prevent flash of wrong role
  if (!hydrated) {
    return null
  }

  return React.createElement(ProfileContext.Provider, { value }, children)
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext)
  if (!ctx) {
    throw new Error('useProfile must be used within a ProfileProvider')
  }
  return ctx
}
