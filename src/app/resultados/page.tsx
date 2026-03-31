'use client'

import { Box, Flex, Text, VStack, HStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { Download, TrendingUp } from 'lucide-react'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import type { CompetencyScore } from '@/types/evaluation'

/* -- Mock data ------------------------------------------------ */
const competencyScores: CompetencyScore[] = [
  { category: 'Visión Estratégica', selfScore: 4.2, teamScore: 3.8 },
  { category: 'Inteligencia Emocional', selfScore: 3.5, teamScore: 4.1 },
  { category: 'Mentoring', selfScore: 4.0, teamScore: 3.6 },
  { category: 'Ejecución y Agilidad', selfScore: 3.8, teamScore: 4.0 },
  { category: 'Comunicación de Impacto', selfScore: 4.5, teamScore: 3.9 },
]

const radarData = competencyScores.map((c) => ({
  subject: c.category,
  self: c.selfScore,
  team: c.teamScore,
  fullMark: 5,
}))

export default function ResultadosPage() {
  const { t } = useTranslation()

  const handleDownloadExcel = () => {
    console.log('Downloading Excel...')
  }

  return (
    <Shell>
      <Header
        title={t('results.title')}
        breadcrumbs={[t('nav.evaluations'), t('nav.myProgress')]}
      />

      <Box p="6" maxW="1200px" mx="auto">
        {/* Actions bar */}
        <Flex justifyContent="flex-end" mb="6">
          <Box
            as="button"
            onClick={handleDownloadExcel}
            px="4"
            py="2.5"
            borderRadius="lg"
            bg="green.500"
            color="white"
            fontSize="sm"
            fontWeight="600"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ opacity: 0.85 }}
            display="flex"
            alignItems="center"
            gap="2"
          >
            <Download size={16} />
            {t('results.downloadExcel')}
          </Box>
        </Flex>

        <Flex gap="6" direction={{ base: 'column', lg: 'row' }}>
          {/* Radar chart */}
          <GlassPanel flex="1" p="6">
            <Flex alignItems="center" gap="2" mb="4">
              <TrendingUp size={20} color="var(--chakra-colors-cyan-400)" />
              <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary">
                {t('results.radarTitle')}
              </Text>
            </Flex>
            <Box h="400px" w="100%" minH="400px" minW="300px" position="relative">
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="rgba(100, 116, 139, 0.2)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 5]}
                    tick={{ fill: '#64748b', fontSize: 10 }}
                  />
                  <Radar
                    name={t('results.selfLabel')}
                    dataKey="self"
                    stroke="#00B4D8"
                    fill="#00B4D8"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Radar
                    name={t('results.teamLabel')}
                    dataKey="team"
                    stroke="#0054A6"
                    fill="#0054A6"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Box>
          </GlassPanel>

          {/* Competency breakdown */}
          <GlassPanel w={{ base: '100%', lg: '420px' }} p="6">
            <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="5">
              {t('results.competencyBreakdown')}
            </Text>
            <VStack gap="5" alignItems="stretch">
              {competencyScores.map((comp) => {
                const gap = comp.selfScore - comp.teamScore
                const gapColor = gap > 0 ? 'orange.400' : gap < 0 ? 'cyan.500' : 'green.400'
                const gapSign = gap > 0 ? '+' : ''

                return (
                  <Box key={comp.category}>
                    <Flex justifyContent="space-between" mb="2">
                      <Text fontSize="sm" fontWeight="500" color="fg.default">
                        {comp.category}
                      </Text>
                      <HStack gap="2">
                        <Text fontSize="xs" fontWeight="600" color={gapColor}>
                          {t('results.gap')}: {gapSign}{gap.toFixed(1)}
                        </Text>
                      </HStack>
                    </Flex>

                    {/* Self bar */}
                    <Flex alignItems="center" gap="2" mb="1.5">
                      <Text fontSize="2xs" color="cyan.500" w="14" flexShrink={0}>
                        Auto
                      </Text>
                      <Box flex="1" h="2.5" bg="bg.muted" borderRadius="full" overflow="hidden">
                        <Box
                          h="100%"
                          borderRadius="full"
                          bg="cyan.500"
                          width={`${(comp.selfScore / 5) * 100}%`}
                          transition="width 0.6s ease-out"
                        />
                      </Box>
                      <Text fontSize="2xs" color="cyan.500" fontWeight="600" w="8" textAlign="right">
                        {comp.selfScore.toFixed(1)}
                      </Text>
                    </Flex>

                    {/* Team bar */}
                    <Flex alignItems="center" gap="2">
                      <Text fontSize="2xs" color="blue.500" w="14" flexShrink={0}>
                        Equipo
                      </Text>
                      <Box flex="1" h="2.5" bg="bg.muted" borderRadius="full" overflow="hidden">
                        <Box
                          h="100%"
                          borderRadius="full"
                          bg="blue.500"
                          width={`${(comp.teamScore / 5) * 100}%`}
                          transition="width 0.6s ease-out"
                        />
                      </Box>
                      <Text fontSize="2xs" color="blue.500" fontWeight="600" w="8" textAlign="right">
                        {comp.teamScore.toFixed(1)}
                      </Text>
                    </Flex>
                  </Box>
                )
              })}
            </VStack>

            {/* Average scores */}
            <Box mt="6" pt="4" borderTop="1px solid" borderColor="border.subtle">
              <Flex justifyContent="space-between">
                <Box textAlign="center" flex="1">
                  <Text fontSize="2xs" color="fg.muted" mb="1">Promedio Auto</Text>
                  <Text fontSize="lg" fontWeight="bold" color="cyan.500">
                    {(competencyScores.reduce((a, c) => a + c.selfScore, 0) / competencyScores.length).toFixed(1)}
                  </Text>
                </Box>
                <Box textAlign="center" flex="1">
                  <Text fontSize="2xs" color="fg.muted" mb="1">Promedio Equipo</Text>
                  <Text fontSize="lg" fontWeight="bold" color="blue.500">
                    {(competencyScores.reduce((a, c) => a + c.teamScore, 0) / competencyScores.length).toFixed(1)}
                  </Text>
                </Box>
                <Box textAlign="center" flex="1">
                  <Text fontSize="2xs" color="fg.muted" mb="1">Brecha Prom.</Text>
                  <Text fontSize="lg" fontWeight="bold" color="orange.400">
                    {((competencyScores.reduce((a, c) => a + (c.selfScore - c.teamScore), 0)) / competencyScores.length).toFixed(1)}
                  </Text>
                </Box>
              </Flex>
            </Box>
          </GlassPanel>
        </Flex>
      </Box>
    </Shell>
  )
}
