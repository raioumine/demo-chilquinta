'use client'

import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts'

interface CompetencyData {
  competency: string
  self: number
  team: number
}

interface CompetencyBreakdownProps {
  data: CompetencyData[]
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; fill: string }>
  label?: string
}

function getGapColor(gap: number): string {
  const absGap = Math.abs(gap)
  if (absGap < 0.5) return '#4ade80'
  if (absGap < 1) return '#fbbf24'
  return '#f87171'
}

function getGapLabel(gap: number): string {
  if (gap > 0.5) return 'Punto ciego'
  if (gap < -0.5) return 'Fortaleza oculta'
  return 'Alineado'
}

const CustomBreakdownTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null

  return (
    <Box
      bg="rgba(15, 23, 42, 0.95)"
      border="1px solid"
      borderColor="rgba(255, 255, 255, 0.12)"
      borderRadius="lg"
      px={3}
      py={2}
      shadow="xl"
    >
      <Text fontSize="sm" fontWeight="semibold" color="white" mb={1}>
        {label}
      </Text>
      {payload.map((entry, index) => (
        <Box key={index} display="flex" alignItems="center" gap={2}>
          <Box w={2} h={2} borderRadius="full" bg={entry.fill} />
          <Text fontSize="xs" color="#94a3b8">
            {entry.name}: <Text as="span" color="white" fontWeight="medium">{entry.value.toFixed(1)}</Text>
          </Text>
        </Box>
      ))}
    </Box>
  )
}

export const CompetencyBreakdown = ({ data }: CompetencyBreakdownProps) => {
  return (
    <GlassPanel p={6}>
      <Text
        fontSize="lg"
        fontWeight="bold"
        fontFamily="'Outfit', sans-serif"
        color="white"
        mb={2}
      >
        Desglose por Competencia
      </Text>
      <Text fontSize="sm" color="#64748b" mb={6}>
        Comparativa entre autoevaluación y promedio del equipo
      </Text>

      {/* Bar chart */}
      <Box h={{ base: '250px', md: '300px' }} minH="250px" position="relative" mb={6}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 5]}
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#1e293b' }}
              tickLine={{ stroke: '#1e293b' }}
            />
            <YAxis
              type="category"
              dataKey="competency"
              width={120}
              tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: "'Inter', sans-serif" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomBreakdownTooltip />} cursor={{ fill: 'rgba(30, 41, 59, 0.3)' }} />
            <Bar dataKey="self" name="Autoevaluación" fill="#0054A6" radius={[0, 4, 4, 0]} barSize={14} />
            <Bar dataKey="team" name="Equipo" fill="#00B4D8" radius={[0, 4, 4, 0]} barSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* Gap indicators */}
      <Box>
        <Text fontSize="sm" fontWeight="semibold" color="#94a3b8" mb={3}>
          Análisis de Brechas
        </Text>
        <Box display="flex" flexDirection="column" gap={2}>
          {data.map((item) => {
            const gap = item.self - item.team
            const gapColor = getGapColor(gap)
            const gapLabel = getGapLabel(gap)

            return (
              <Box
                key={item.competency}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                px={4}
                py={2.5}
                borderRadius="lg"
                bg="rgba(30, 41, 59, 0.2)"
                border="1px solid"
                borderColor="rgba(51, 65, 85, 0.2)"
              >
                <Text fontSize="sm" color="#e2e8f0" flex={1}>
                  {item.competency}
                </Text>
                <Box display="flex" alignItems="center" gap={3}>
                  <Text fontSize="sm" fontWeight="bold" color={gapColor}>
                    {gap > 0 ? '+' : ''}{gap.toFixed(1)}
                  </Text>
                  <Box
                    px={2}
                    py={0.5}
                    borderRadius="full"
                    fontSize="2xs"
                    fontWeight="semibold"
                    bg={`color-mix(in srgb, ${gapColor} 15%, transparent)`}
                    color={gapColor}
                  >
                    {gapLabel}
                  </Box>
                </Box>
              </Box>
            )
          })}
        </Box>
      </Box>

      {/* Legend */}
      <Box display="flex" justifyContent="center" gap={6} mt={4} pt={4} borderTop="1px solid" borderColor="rgba(51, 65, 85, 0.2)">
        <Box display="flex" alignItems="center" gap={2}>
          <Box w={3} h={3} borderRadius="sm" bg="#0054A6" />
          <Text fontSize="xs" color="#94a3b8">Autoevaluación</Text>
        </Box>
        <Box display="flex" alignItems="center" gap={2}>
          <Box w={3} h={3} borderRadius="sm" bg="#00B4D8" />
          <Text fontSize="xs" color="#94a3b8">Equipo</Text>
        </Box>
      </Box>
    </GlassPanel>
  )
}
