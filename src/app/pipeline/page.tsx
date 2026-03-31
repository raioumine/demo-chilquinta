'use client'

import { Box, Flex, Text, VStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  ArrowRight,
  Clock,
  AlertTriangle,
  Zap,
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { mockPipeline } from '@/services/mockData'
import type { ReadinessLevel } from '@/types'

const readinessConfig: Record<ReadinessLevel, { color: string; bg: string; icon: typeof Zap }> = {
  'SHORT TERM': { color: 'green.400', bg: 'green.500/15', icon: Zap },
  'MEDIUM TERM': { color: 'blue.500', bg: 'blue.500/15', icon: ArrowUpRight },
  'LONG TERM': { color: 'orange.400', bg: 'orange.500/15', icon: Clock },
  'NOT READY': { color: 'red.400', bg: 'red.500/15', icon: AlertTriangle },
}

export default function PipelinePage() {
  const { t } = useTranslation()

  const sorted = [...mockPipeline].sort((a, b) => {
    const order: Record<ReadinessLevel, number> = { 'SHORT TERM': 1, 'MEDIUM TERM': 2, 'LONG TERM': 3, 'NOT READY': 4 }
    return order[a.readiness] - order[b.readiness]
  })

  return (
    <Shell>
      <Header
        title={t('pipeline.title')}
        breadcrumbs={[t('nav.general'), t('nav.pipeline')]}
      />
      <Box p={{ base: '4', md: '6' }} maxW="1200px" mx="auto">
        {/* Summary cards */}
        <Flex gap="4" mb="6" flexWrap="wrap">
          {(['SHORT TERM', 'MEDIUM TERM', 'LONG TERM', 'NOT READY'] as ReadinessLevel[]).map((level) => {
            const config = readinessConfig[level]
            const count = mockPipeline.filter(p => p.readiness === level).length
            const Icon = config.icon
            return (
              <GlassPanel key={level} p="4" flex="1" minW={{ base: '140px', md: '180px' }}>
                <Flex alignItems="center" gap="3">
                  <Flex
                    w="10"
                    h="10"
                    borderRadius="xl"
                    bg={config.bg}
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Icon size={20} color={`var(--chakra-colors-${config.color.replace('.', '-')})`} />
                  </Flex>
                  <Box>
                    <Text fontSize="2xl" fontWeight="bold" color="heading.primary">{count}</Text>
                    <Text fontSize="2xs" fontWeight="600" color={config.color}>{level}</Text>
                  </Box>
                </Flex>
              </GlassPanel>
            )
          })}
        </Flex>

        {/* Pie chart */}
        <GlassPanel p="6" mb="6">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
            Distribución de Disposición
          </Text>
          <Box h="260px" w="100%" minH="260px" position="relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'SHORT TERM', value: mockPipeline.filter(p => p.readiness === 'SHORT TERM').length, color: '#22c55e' },
                    { name: 'MEDIUM TERM', value: mockPipeline.filter(p => p.readiness === 'MEDIUM TERM').length, color: '#0054A6' },
                    { name: 'LONG TERM', value: mockPipeline.filter(p => p.readiness === 'LONG TERM').length, color: '#f97316' },
                    { name: 'NOT READY', value: mockPipeline.filter(p => p.readiness === 'NOT READY').length, color: '#ef4444' },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  label={false}
                  labelLine={false}
                >
                  {['#22c55e', '#0054A6', '#f97316', '#ef4444'].map((color, i) => (
                    <Cell key={`cell-${i}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </GlassPanel>

        {/* Pipeline table */}
        <GlassPanel p="6">
          <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="1">
            {t('pipeline.subtitle')}
          </Text>
          <Text fontSize="sm" color="fg.muted" mb="6">
            Chilquinta Energía — Consolidación automática de evaluaciones
          </Text>

          {/* Table - scrollable on mobile */}
          <Box overflowX="auto">
            <Box minW="700px">
              {/* Table header */}
              <Flex
                px="4"
                py="3"
                borderRadius="lg"
                bg="bg.muted"
                mb="3"
                gap="4"
              >
                <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase">{t('pipeline.name')}</Text>
                <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase">{t('pipeline.channel')}</Text>
                <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase">{t('pipeline.nextPosition')}</Text>
                <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" textAlign="center">{t('pipeline.score')}</Text>
                <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" textAlign="center">{t('pipeline.voluntad')}</Text>
                <Text flex="1.5" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" textAlign="center">{t('pipeline.readiness')}</Text>
              </Flex>

              {/* Rows */}
              <VStack gap="2" alignItems="stretch">
                {sorted.map((entry, i) => {
                  const config = readinessConfig[entry.readiness]
                  return (
                    <Flex
                      key={i}
                      px="4"
                      py="3"
                      borderRadius="lg"
                      border="1px solid"
                      borderColor="border.subtle"
                      gap="4"
                      alignItems="center"
                      transition="all 0.2s"
                      _hover={{ borderColor: 'blue.500/30', bg: 'blue.500/5' }}
                    >
                      <Box flex="2">
                        <Text fontSize="sm" fontWeight="600" color="fg.default">{entry.user.name}</Text>
                        <Text fontSize="2xs" color="fg.muted">{entry.user.role}</Text>
                      </Box>
                      <Box flex="1">
                        <Box
                          display="inline-block"
                          px="2"
                          py="0.5"
                          borderRadius="md"
                          bg="blue.500/10"
                          fontSize="2xs"
                          fontWeight="600"
                          color="blue.500"
                        >
                          {entry.channel}
                        </Box>
                      </Box>
                      <Flex flex="2" alignItems="center" gap="1.5">
                        <ArrowRight size={14} color="var(--chakra-colors-fg-muted)" />
                        <Text fontSize="sm" color="fg.default">{entry.nextPosition}</Text>
                      </Flex>
                      <Text flex="1" fontSize="sm" fontWeight="600" color="heading.primary" textAlign="center">
                        {entry.overallScore.toFixed(1)}
                      </Text>
                      <Text flex="1" fontSize="sm" fontWeight="600" color={entry.voluntadGanar >= 4 ? 'green.400' : entry.voluntadGanar >= 3 ? 'blue.500' : 'red.400'} textAlign="center">
                        {entry.voluntadGanar.toFixed(1)}
                      </Text>
                      <Flex flex="1.5" justifyContent="center">
                        <Box
                          px="3"
                          py="1"
                          borderRadius="full"
                          bg={config.bg}
                          fontSize="2xs"
                          fontWeight="700"
                          color={config.color}
                          textTransform="uppercase"
                        >
                          {entry.readiness}
                        </Box>
                      </Flex>
                    </Flex>
                  )
                })}
              </VStack>
            </Box>
          </Box>
        </GlassPanel>
      </Box>
    </Shell>
  )
}
