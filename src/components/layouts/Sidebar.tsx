'use client'

import { Suspense } from 'react'
import { Box, Flex, Text, VStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  LayoutDashboard,
  ClipboardList,
  TrendingUp,
  Users,
  Download,
  Send,
  LogOut,
  Shield,
  User,
  Zap,
  Route,
  UserCircle,
  Upload,
} from 'lucide-react'
import { ThemeToggle } from '@/components/atoms/ThemeToggle'
import { LanguageSwitcher } from '@/components/atoms/LanguageSwitcher'
import { useProfile, PROFILE_INFO } from '@/store/profile-store'
import { useSidebar } from './Shell'

interface NavItemProps {
  href: string
  icon: React.ReactNode
  label: string
  active?: boolean
}

function NavItem({ href, icon, label, active }: NavItemProps) {
  const { close } = useSidebar()
  return (
    <Link href={href} style={{ textDecoration: 'none', width: '100%' }} onClick={close}>
      <Flex
        alignItems="center"
        gap="3"
        px="3"
        py="2.5"
        borderRadius="lg"
        cursor="pointer"
        bg={active ? 'blue.500/15' : 'transparent'}
        color={active ? 'blue.500' : 'fg.muted'}
        fontWeight={active ? '600' : '400'}
        transition="all 0.2s"
        _hover={{
          bg: active ? 'blue.500/15' : 'bg.muted',
          color: active ? 'blue.500' : 'fg.default',
        }}
        position="relative"
      >
        {active && (
          <Box
            position="absolute"
            left="0"
            top="50%"
            transform="translateY(-50%)"
            width="3px"
            height="60%"
            bg="blue.500"
            borderRadius="full"
          />
        )}
        {icon}
        <Text fontSize="sm">{label}</Text>
      </Flex>
    </Link>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Text
      fontSize="2xs"
      fontWeight="700"
      letterSpacing="wider"
      color="fg.muted"
      px="3"
      pt="4"
      pb="1"
      textTransform="uppercase"
    >
      {children}
    </Text>
  )
}

export function Sidebar() {
  return (
    <Suspense fallback={null}>
      <SidebarInner />
    </Suspense>
  )
}

function SidebarInner() {
  const { t } = useTranslation()
  const rawPathname = usePathname()
  const pathname = rawPathname.replace(/\/+$/, '') || '/'
  const router = useRouter()
  const { isAdmin, toggleRole } = useProfile()
  const profileInfo = PROFILE_INFO[isAdmin ? 'admin' : 'user']
  const { isOpen, close } = useSidebar()
  const searchParams = useSearchParams()
  const currentTab = searchParams.get('tab')

  return (
    <Flex
      as="nav"
      direction="column"
      w="260px"
      h="100vh"
      bg="bg.surface"
      backdropFilter="blur(16px)"
      borderRight="1px solid"
      borderColor="border.subtle"
      flexShrink={0}
      position={{ base: 'fixed', lg: 'relative' }}
      left="0"
      top="0"
      transform={{ base: isOpen ? 'translateX(0)' : 'translateX(-100%)', lg: 'none' }}
      transition="transform 0.3s ease, visibility 0.3s"
      visibility={{ base: isOpen ? 'visible' : 'hidden', lg: 'visible' }}
      zIndex={20}
    >
      {/* Chilquinta Logo */}
      <Flex alignItems="center" gap="3" px="5" h="16" borderBottom="1px solid" borderColor="border.subtle">
        <Flex
          w="8"
          h="8"
          borderRadius="lg"
          bg="blue.500"
          alignItems="center"
          justifyContent="center"
        >
          <Zap size={16} color="white" fill="white" />
        </Flex>
        <Box>
          <Text fontSize="sm" fontWeight="bold" fontFamily="heading" color="heading.primary">
            Chilquinta
          </Text>
          <Text fontSize="2xs" color="fg.muted">
            Desarrollo Comercial
          </Text>
        </Box>
      </Flex>

      {/* Profile switcher */}
      <Flex
        mx="3"
        mt="3"
        p="1"
        borderRadius="lg"
        bg="bg.muted"
        border="1px solid"
        borderColor="border.subtle"
      >
        <Flex
          flex="1"
          alignItems="center"
          justifyContent="center"
          gap="1.5"
          py="1.5"
          borderRadius="md"
          cursor="pointer"
          bg={isAdmin ? 'blue.500/20' : 'transparent'}
          color={isAdmin ? 'blue.500' : 'fg.muted'}
          fontWeight={isAdmin ? '600' : '400'}
          fontSize="xs"
          transition="all 0.2s"
          onClick={() => { if (!isAdmin) { toggleRole(); if (pathname !== '/') router.push('/') } }}
        >
          <Shield size={13} />
          Admin
        </Flex>
        <Flex
          flex="1"
          alignItems="center"
          justifyContent="center"
          gap="1.5"
          py="1.5"
          borderRadius="md"
          cursor="pointer"
          bg={!isAdmin ? 'cyan.500/20' : 'transparent'}
          color={!isAdmin ? 'cyan.700' : 'fg.muted'}
          fontWeight={!isAdmin ? '600' : '400'}
          fontSize="xs"
          transition="all 0.2s"
          onClick={() => { if (isAdmin) { toggleRole(); if (pathname !== '/') router.push('/') } }}
        >
          <User size={13} />
          Colaborador
        </Flex>
      </Flex>

      {/* Navigation */}
      <VStack flex="1" gap="0.5" px="3" py="2" overflowY="auto" alignItems="stretch">
        {isAdmin ? (
          <>
            <SectionLabel>GESTIÓN</SectionLabel>
            <NavItem
              href="/"
              icon={<LayoutDashboard size={18} />}
              label="Dashboard"
              active={pathname === '/'}
            />
            <NavItem
              href="/pipeline"
              icon={<TrendingUp size={18} />}
              label="Pipeline de Talento"
              active={pathname === '/pipeline'}
            />

            <SectionLabel>EVALUACIONES</SectionLabel>
            <NavItem
              href="/admin"
              icon={<Users size={18} />}
              label="Gestionar Usuarios"
              active={pathname === '/admin' && !currentTab}
            />
            <NavItem
              href="/admin?tab=send"
              icon={<Send size={18} />}
              label="Envío Masivo"
              active={pathname === '/admin' && currentTab === 'send'}
            />
            <NavItem
              href="/admin?tab=export"
              icon={<Download size={18} />}
              label="Exportar Resultados"
              active={pathname === '/admin' && currentTab === 'export'}
            />
            <NavItem
              href="/admin?tab=upload"
              icon={<Upload size={18} />}
              label="Cargar Datos"
              active={pathname === '/admin' && currentTab === 'upload'}
            />
          </>
        ) : (
          <>
            <SectionLabel>MI ESPACIO</SectionLabel>
            <NavItem
              href="/"
              icon={<LayoutDashboard size={18} />}
              label="Mi Panel"
              active={pathname === '/'}
            />
            <NavItem
              href="/career-path"
              icon={<Route size={18} />}
              label="Plan de Carrera"
              active={pathname === '/career-path'}
            />
            <NavItem
              href="/perfil"
              icon={<UserCircle size={18} />}
              label="Mi Perfil"
              active={pathname === '/perfil'}
            />

            <SectionLabel>EVALUACIONES</SectionLabel>
            <NavItem
              href="/evaluaciones"
              icon={<ClipboardList size={18} />}
              label="Mis Evaluaciones"
              active={pathname === '/evaluaciones' || pathname.startsWith('/evaluaciones/')}
            />
            <NavItem
              href="/resultados"
              icon={<TrendingUp size={18} />}
              label="Mis Resultados"
              active={pathname === '/resultados'}
            />
          </>
        )}
      </VStack>

      {/* Bottom section */}
      <Box borderTop="1px solid" borderColor="border.subtle" px="4" py="3">
        <Flex alignItems="center" gap="2" mb="3">
          <ThemeToggle />
          <LanguageSwitcher />
        </Flex>
        <Flex alignItems="center" gap="3" mb="2">
          <Box
            w="8"
            h="8"
            borderRadius="full"
            bg="blue.500/20"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text fontSize="xs" fontWeight="bold" color="blue.500">
              {profileInfo.initials}
            </Text>
          </Box>
          <Box flex="1" minW="0">
            <Text fontSize="sm" fontWeight="500" color="fg.default" truncate>
              {profileInfo.name}
            </Text>
            <Text fontSize="2xs" color="fg.muted" truncate>
              {profileInfo.email}
            </Text>
          </Box>
        </Flex>
        <Link href="/login" style={{ textDecoration: 'none' }}>
          <Flex
            alignItems="center"
            gap="2"
            px="3"
            py="2"
            borderRadius="lg"
            cursor="pointer"
            color="fg.muted"
            transition="all 0.2s"
            _hover={{ bg: 'red.500/10', color: 'red.400' }}
          >
            <LogOut size={16} />
            <Text fontSize="sm">{t('nav.logout')}</Text>
          </Flex>
        </Link>
      </Box>
    </Flex>
  )
}
