'use client'

import { Flex, Text, Box } from '@chakra-ui/react'
import { ChevronRight, Shield, User, ArrowLeftRight, Menu } from 'lucide-react'
import { useRouter, usePathname } from 'next/navigation'
import { useProfile, PROFILE_INFO } from '@/store/profile-store'
import { useSidebar } from './Shell'

interface HeaderProps {
  title: string
  breadcrumbs?: string[]
}

export function Header({ title, breadcrumbs = [] }: HeaderProps) {
  const { role, isAdmin, toggleRole } = useProfile()
  const profileInfo = PROFILE_INFO[role]
  const router = useRouter()
  const pathname = usePathname()
  const { toggle } = useSidebar()

  const handleSwitch = () => {
    toggleRole()
    if (pathname !== '/') {
      router.push('/')
    }
  }

  return (
    <Flex
      as="header"
      h="16"
      px={{ base: '3', md: '6' }}
      alignItems="center"
      justifyContent="space-between"
      borderBottom="1px solid"
      borderColor="border.subtle"
      bg="bg.surface"
      backdropFilter="blur(12px)"
      flexShrink={0}
    >
      <Flex alignItems="center" gap="3">
        {/* Hamburger button - mobile only */}
        <Flex
          display={{ base: 'flex', lg: 'none' }}
          minW="44px"
          minH="44px"
          alignItems="center"
          justifyContent="center"
          borderRadius="lg"
          cursor="pointer"
          color="fg.muted"
          transition="all 0.2s"
          _hover={{ bg: 'bg.muted', color: 'fg.default' }}
          onClick={toggle}
        >
          <Menu size={20} />
        </Flex>
        <Box>
          {breadcrumbs.length > 0 && (
            <Flex alignItems="center" gap="1" mb="0.5">
              {breadcrumbs.map((crumb, i) => (
                <Flex key={i} alignItems="center" gap="1">
                  {i > 0 && <ChevronRight size={12} color="var(--chakra-colors-fg-muted)" />}
                  <Text fontSize="xs" color="fg.muted">
                    {crumb}
                  </Text>
                </Flex>
              ))}
            </Flex>
          )}
          <Text
            fontSize="lg"
            fontWeight="bold"
            fontFamily="heading"
            color="heading.primary"
          >
            {title}
          </Text>
        </Box>
      </Flex>

      {/* Quick profile switch */}
      <Flex
        alignItems="center"
        gap="2"
        px="3"
        py="1.5"
        borderRadius="full"
        bg={isAdmin ? 'blue.500/12' : 'cyan.500/12'}
        border="1px solid"
        borderColor={isAdmin ? 'blue.500/25' : 'cyan.500/25'}
        cursor="pointer"
        transition="all 0.2s"
        _hover={{ transform: 'scale(1.02)', shadow: 'sm' }}
        onClick={handleSwitch}
      >
        <Flex
          w="6"
          h="6"
          borderRadius="full"
          bg={`${profileInfo.color}.500/25`}
          alignItems="center"
          justifyContent="center"
        >
          {isAdmin ? (
            <Shield size={12} color="var(--chakra-colors-blue-500)" />
          ) : (
            <User size={12} color="var(--chakra-colors-cyan-600)" />
          )}
        </Flex>
        <Text fontSize="xs" fontWeight="600" color={isAdmin ? 'blue.500' : 'cyan.600'}>
          {profileInfo.name.split(' ')[0]}
        </Text>
        <ArrowLeftRight size={12} color="var(--chakra-colors-fg-muted)" />
      </Flex>
    </Flex>
  )
}
