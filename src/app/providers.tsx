'use client'

import { ChakraProvider } from '@chakra-ui/react'
import { ThemeProvider } from 'next-themes'
import { system } from '@/theme'
import { ProfileProvider } from '@/store/profile-store'
import '@/i18n'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <ProfileProvider>
          {children}
        </ProfileProvider>
      </ThemeProvider>
    </ChakraProvider>
  )
}
