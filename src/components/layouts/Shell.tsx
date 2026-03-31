'use client'

import { useState, createContext, useContext } from 'react'
import { Flex, Box } from '@chakra-ui/react'
import { BackgroundBlobs } from '@/components/atoms/BackgroundBlobs'
import { Sidebar } from './Sidebar'

interface SidebarContextType {
  isOpen: boolean
  toggle: () => void
  close: () => void
}

const SidebarContext = createContext<SidebarContextType>({
  isOpen: false,
  toggle: () => {},
  close: () => {},
})

export const useSidebar = () => useContext(SidebarContext)

interface ShellProps {
  children: React.ReactNode
}

export function Shell({ children }: ShellProps) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = () => setIsOpen((v) => !v)
  const close = () => setIsOpen(false)

  return (
    <SidebarContext.Provider value={{ isOpen, toggle, close }}>
      <Flex h="100vh" w="100%" overflow="hidden" bg="bg.canvas" position="relative">
        <BackgroundBlobs />
        <Sidebar />
        {/* Overlay for mobile when sidebar is open */}
        <Box
          display={{ base: isOpen ? 'block' : 'none', lg: 'none' }}
          position="fixed"
          inset="0"
          bg="blackAlpha.600"
          zIndex={19}
          onClick={close}
        />
        <Box
          flex="1"
          minW="0"
          position="relative"
          zIndex={1}
          overflowY="auto"
          css={{
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { background: 'transparent' },
            '&::-webkit-scrollbar-thumb': {
              background: 'rgba(100, 116, 139, 0.3)',
              borderRadius: '3px',
            },
          }}
        >
          {children}
        </Box>
      </Flex>
    </SidebarContext.Provider>
  )
}
