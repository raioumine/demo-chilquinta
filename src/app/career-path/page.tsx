'use client'

import { Box, Flex, Text, VStack, SimpleGrid } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  Star,
  Zap,
  Crown,
  Target,
  TrendingUp,
} from 'lucide-react'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { useProfile, PROFILE_INFO } from '@/store/profile-store'

const SALES_PATH = [
  { title: 'Residencial', subtitle: 'Ejecutivo Jr.', icon: Target, level: 1 },
  { title: 'Comercial', subtitle: 'Ejecutivo', icon: Zap, level: 2 },
  { title: 'Industrial', subtitle: 'Ejecutivo Sr.', icon: TrendingUp, level: 3 },
  { title: 'Corporativo', subtitle: 'Key Account', icon: Star, level: 4 },
  { title: 'Gerencia', subtitle: 'Comercial', icon: Crown, level: 5 },
]

const ANALYTICS_PATH = [
  { title: 'Analista Jr.', subtitle: 'Nivel Inicial', icon: Target, level: 1 },
  { title: 'Analista', subtitle: 'Operaciones', icon: Zap, level: 2 },
  { title: 'Coord. Revenue', subtitle: 'Coordinador', icon: TrendingUp, level: 3 },
  { title: 'Líder Estrategia', subtitle: 'Senior', icon: Star, level: 4 },
  { title: 'Gerencia', subtitle: 'Operaciones', icon: Crown, level: 5 },
]

function PathStep({ step, isActive, isCompleted, isLast }: {
  step: typeof SALES_PATH[0]
  isActive: boolean
  isCompleted: boolean
  isLast: boolean
}) {
  const Icon = step.icon
  return (
    <Flex alignItems="center" gap="0">
      <Flex direction="column" alignItems="center" gap="2" minW="120px">
        <Flex
          w="16"
          h="16"
          borderRadius="full"
          bg={isActive ? 'blue.500' : isCompleted ? 'cyan.500' : 'bg.muted'}
          alignItems="center"
          justifyContent="center"
          border="3px solid"
          borderColor={isActive ? 'cyan.400' : isCompleted ? 'cyan.600' : 'border.subtle'}
          position="relative"
          transition="all 0.3s"
          shadow={isActive ? '0 0 20px rgba(0, 84, 166, 0.4)' : 'none'}
        >
          <Icon
            size={24}
            color={isActive || isCompleted ? 'white' : 'var(--chakra-colors-fg-muted)'}
            fill={isActive ? 'white' : 'none'}
          />
          {isActive && (
            <Box
              position="absolute"
              bottom="-6px"
              px="2"
              py="0.5"
              borderRadius="full"
              bg="yellow.400"
              fontSize="2xs"
              fontWeight="800"
              color="black"
            >
              AQUÍ
            </Box>
          )}
        </Flex>
        <Box textAlign="center">
          <Text
            fontSize="sm"
            fontWeight={isActive ? '800' : '600'}
            color={isActive ? 'heading.primary' : isCompleted ? 'cyan.600' : 'fg.muted'}
            fontFamily="heading"
          >
            {step.title}
          </Text>
          <Text fontSize="2xs" color="fg.muted">
            {step.subtitle}
          </Text>
        </Box>
      </Flex>
      {!isLast && (
        <Box px="2" mb="6">
          <ArrowRight
            size={20}
            color={isCompleted ? 'var(--chakra-colors-cyan-500)' : 'var(--chakra-colors-fg-muted)'}
          />
        </Box>
      )}
    </Flex>
  )
}

export default function CareerPathPage() {
  const { t } = useTranslation()
  const { isAdmin } = useProfile()
  const profileInfo = PROFILE_INFO[isAdmin ? 'admin' : 'user']
  const currentChannel = profileInfo.channel as string

  const isBackOffice = currentChannel === 'Operaciones'
  const activeIndex = isBackOffice ? 1 : currentChannel === 'Residencial' ? 0 : currentChannel === 'Comercial' ? 1 : currentChannel === 'Industrial' ? 2 : currentChannel === 'Corporativo' ? 3 : 4

  return (
    <Shell>
      <Header
        title={t('careerPath.title')}
        breadcrumbs={[t('nav.general'), t('nav.careerPath')]}
      />
      <Box p="6" maxW="1200px" mx="auto">
        {/* Header Banner */}
        <Box
          borderRadius="2xl"
          overflow="hidden"
          mb="8"
          position="relative"
          h={{ base: '220px', md: '320px' }}
          bg="blue.500"
        >
          <Box
            position="absolute"
            inset="0"
            bgGradient="to-t"
            gradientFrom="blue.900"
            gradientVia="blue.700"
            gradientTo="cyan.600"
            opacity={0.95}
          />
          <Box
            position="absolute"
            inset="0"
            opacity={0.1}
            backgroundImage="radial-gradient(circle at 20% 80%, rgba(255,209,0,0.4) 0%, transparent 40%), radial-gradient(circle at 80% 20%, rgba(0,180,216,0.4) 0%, transparent 40%)"
          />
          <Flex
            position="relative"
            h="100%"
            direction="column"
            justifyContent="flex-end"
            alignItems="flex-start"
            gap="2"
            px={{ base: 6, md: 10 }}
            pb={{ base: 6, md: 8 }}
          >
            <Flex alignItems="center" gap="3">
              <Zap size={36} color="#FFD100" fill="#FFD100" />
              <Text
                fontSize={{ base: '3xl', md: '5xl' }}
                fontWeight="900"
                fontFamily="heading"
                color="white"
                textTransform="uppercase"
                letterSpacing="wider"
                textShadow="0 2px 30px rgba(0,0,0,0.3)"
                lineHeight="1.1"
              >
                Plan de Carrera
              </Text>
            </Flex>
            <Text
              fontSize={{ base: 'sm', md: 'lg' }}
              fontWeight="600"
              color="white"
              opacity={0.95}
              textShadow="0 1px 10px rgba(0,0,0,0.3)"
            >
              {t('careerPath.subtitle')}
            </Text>
            <Flex
              mt="1"
              px="4"
              py="1.5"
              borderRadius="full"
              bg="yellow.400"
              color="black"
              fontSize="xs"
              fontWeight="800"
              textTransform="uppercase"
              letterSpacing="wide"
            >
              Chilquinta Energía — Desarrollo Comercial
            </Flex>
          </Flex>
        </Box>

        {/* Sales Path */}
        <GlassPanel p="6" mb="6">
          <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="1">
            {t('careerPath.salesPath')}
          </Text>
          <Text fontSize="sm" color="fg.muted" mb="6">
            Residencial {'\u2192'} Comercial {'\u2192'} Industrial {'\u2192'} Corporativo {'\u2192'} Gerencia Comercial
          </Text>
          <Flex
            justifyContent="center"
            alignItems="flex-start"
            flexWrap="wrap"
            gap="2"
            py="4"
          >
            {SALES_PATH.map((step, i) => (
              <PathStep
                key={step.title}
                step={step}
                isActive={!isBackOffice && i === activeIndex}
                isCompleted={!isBackOffice && i < activeIndex}
                isLast={i === SALES_PATH.length - 1}
              />
            ))}
          </Flex>
        </GlassPanel>

        {/* Analytics Path */}
        <GlassPanel p="6" mb="6">
          <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="1">
            {t('careerPath.analyticsPath')}
          </Text>
          <Text fontSize="sm" color="fg.muted" mb="6">
            Analista Jr. {'\u2192'} Analista {'\u2192'} Coord. Revenue {'\u2192'} Líder Estrategia {'\u2192'} Gerencia
          </Text>
          <Flex
            justifyContent="center"
            alignItems="flex-start"
            flexWrap="wrap"
            gap="2"
            py="4"
          >
            {ANALYTICS_PATH.map((step, i) => (
              <PathStep
                key={step.title}
                step={step}
                isActive={isBackOffice && i === activeIndex}
                isCompleted={isBackOffice && i < activeIndex}
                isLast={i === ANALYTICS_PATH.length - 1}
              />
            ))}
          </Flex>
        </GlassPanel>

        {/* Current Status */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="6">
          <GlassPanel p="6">
            <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
              {t('careerPath.currentPosition')}
            </Text>
            <Flex alignItems="center" gap="4">
              <Flex
                w="14"
                h="14"
                borderRadius="full"
                bg="blue.500"
                alignItems="center"
                justifyContent="center"
                border="3px solid"
                borderColor="cyan.400"
              >
                <Zap size={28} color="white" fill="white" />
              </Flex>
              <Box>
                <Text fontSize="lg" fontWeight="700" color="heading.primary">
                  {profileInfo.role}
                </Text>
                <Text fontSize="sm" color="fg.muted">
                  Canal: {profileInfo.channel}
                </Text>
              </Box>
            </Flex>
          </GlassPanel>

          <GlassPanel p="6">
            <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
              {t('careerPath.nextPosition')}
            </Text>
            <Flex alignItems="center" gap="4">
              <Flex
                w="14"
                h="14"
                borderRadius="full"
                bg="cyan.500/15"
                alignItems="center"
                justifyContent="center"
                border="3px dashed"
                borderColor="cyan.500/50"
              >
                <Star size={28} color="var(--chakra-colors-cyan-500)" />
              </Flex>
              <Box>
                <Text fontSize="lg" fontWeight="700" color="cyan.600">
                  {isBackOffice ? 'Coord. Revenue' : currentChannel === 'Residencial' ? 'Ejecutivo Comercial' : currentChannel === 'Comercial' ? 'Ejecutivo Industrial' : currentChannel === 'Industrial' ? 'Key Account Corporativo' : 'Gerencia Comercial'}
                </Text>
                <Text fontSize="sm" color="fg.muted">
                  Completa tu evaluación para avanzar
                </Text>
              </Box>
            </Flex>
          </GlassPanel>
        </SimpleGrid>
      </Box>
    </Shell>
  )
}
