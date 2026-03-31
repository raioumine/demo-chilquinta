'use client'

import { useEffect, useRef, useState } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface KpiCardProps {
  icon: React.ReactNode
  label: string
  value: number
  change?: number
  color?: string
  animated?: boolean
}

function useCountUp(target: number, duration = 1200, enabled = true) {
  const [current, setCurrent] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) {
      setCurrent(target)
      return
    }

    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(eased * target * 10) / 10)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration, enabled])

  return current
}

export const KpiCard = ({
  icon,
  label,
  value,
  change,
  color = '#00B4D8',
  animated = true,
}: KpiCardProps) => {
  const displayValue = useCountUp(value, 1200, animated)
  const isPositiveChange = change !== undefined && change >= 0

  return (
    <GlassPanel
      p={5}
      _hover={{
        transform: 'translateY(-2px)',
        shadow: 'lg',
      }}
    >
      <Box display="flex" alignItems="flex-start" justifyContent="space-between">
        <Box>
          <Text fontSize="sm" color="#94a3b8" mb={1} fontFamily="'Inter', sans-serif">
            {label}
          </Text>
          <Text
            fontSize="3xl"
            fontWeight="bold"
            fontFamily="'Outfit', sans-serif"
            color="white"
            lineHeight="1"
          >
            {Number.isInteger(value) ? Math.round(displayValue) : displayValue.toFixed(1)}
          </Text>
        </Box>
        <Box
          p={2.5}
          borderRadius="xl"
          bg={`color-mix(in srgb, ${color} 15%, transparent)`}
          color={color}
          fontSize="xl"
        >
          {icon}
        </Box>
      </Box>

      {change !== undefined && (
        <Box display="flex" alignItems="center" gap={1} mt={3}>
          {isPositiveChange ? (
            <TrendingUp size={14} color="#4ade80" />
          ) : (
            <TrendingDown size={14} color="#f87171" />
          )}
          <Text
            fontSize="xs"
            fontWeight="medium"
            color={isPositiveChange ? '#4ade80' : '#f87171'}
          >
            {isPositiveChange ? '+' : ''}{change}%
          </Text>
          <Text fontSize="xs" color="#64748b">
            vs. periodo anterior
          </Text>
        </Box>
      )}
    </GlassPanel>
  )
}
