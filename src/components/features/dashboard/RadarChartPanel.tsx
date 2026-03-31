'use client'

import { Box, Text } from '@chakra-ui/react'
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts'
import { GlassPanel } from '@/components/atoms/GlassPanel'

interface RadarDataPoint {
  subject: string
  self: number
  team: number
}

interface RadarChartPanelProps {
  data: RadarDataPoint[]
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}

const CustomRadarTooltip = ({ active, payload, label }: CustomTooltipProps) => {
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
        <Box key={index} display="flex" alignItems="center" gap={2} mb={0.5}>
          <Box w={2} h={2} borderRadius="full" bg={entry.color} />
          <Text fontSize="xs" color="#94a3b8">
            {entry.name}: <Text as="span" color="white" fontWeight="medium">{entry.value.toFixed(1)}</Text>
          </Text>
        </Box>
      ))}
    </Box>
  )
}

const DEFAULT_DATA: RadarDataPoint[] = [
  { subject: 'Estrategia', self: 4.2, team: 3.8 },
  { subject: 'Int. Emocional', self: 3.5, team: 4.1 },
  { subject: 'Mentoring', self: 4.0, team: 3.6 },
  { subject: 'Ejecución', self: 3.8, team: 4.0 },
  { subject: 'Comunicación', self: 4.5, team: 3.9 },
]

export const RadarChartPanel = ({ data = DEFAULT_DATA }: RadarChartPanelProps) => {
  return (
    <GlassPanel p={6}>
      <Text
        fontSize="lg"
        fontWeight="bold"
        fontFamily="'Outfit', sans-serif"
        color="white"
        mb={4}
      >
        Comparativa de Competencias
      </Text>
      <Box h={{ base: '280px', md: '360px' }} minH="280px" position="relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#1e293b" strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: '#94a3b8',
                fontSize: 12,
                fontFamily: "'Inter', sans-serif",
              }}
            />
            <Radar
              name="Autoevaluación"
              dataKey="self"
              stroke="#0054A6"
              fill="#0054A6"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Radar
              name="Equipo"
              dataKey="team"
              stroke="#00B4D8"
              fill="#00B4D8"
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Tooltip content={<CustomRadarTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </Box>
      <Box display="flex" justifyContent="center" gap={6} mt={2}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box w={3} h={3} borderRadius="full" bg="#0054A6" />
          <Text fontSize="sm" color="#94a3b8">Autoevaluación</Text>
        </Box>
        <Box display="flex" alignItems="center" gap={2}>
          <Box w={3} h={3} borderRadius="full" bg="#00B4D8" />
          <Text fontSize="sm" color="#94a3b8">Equipo</Text>
        </Box>
      </Box>
    </GlassPanel>
  )
}
