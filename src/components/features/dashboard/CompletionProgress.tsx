'use client'

import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { CheckCircle, Circle } from 'lucide-react'

interface EvaluationItem {
  id: string
  label: string
  completed: boolean
}

interface CompletionProgressProps {
  completedCount: number
  totalCount: number
  evaluations: EvaluationItem[]
}

export const CompletionProgress = ({
  completedCount,
  totalCount,
  evaluations,
}: CompletionProgressProps) => {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <GlassPanel p={6}>
      <Text
        fontSize="lg"
        fontWeight="bold"
        fontFamily="'Outfit', sans-serif"
        color="white"
        mb={5}
      >
        Progreso de Evaluaciones
      </Text>

      <Box display="flex" flexDirection={{ base: 'column', md: 'row' }} alignItems="center" gap={6}>
        {/* Circular progress */}
        <Box position="relative" flexShrink={0}>
          <svg width="120" height="120" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#1e293b"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00B4D8" />
                <stop offset="100%" stopColor="#0054A6" />
              </linearGradient>
            </defs>
          </svg>
          <Box
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            textAlign="center"
          >
            <Text fontSize="2xl" fontWeight="bold" fontFamily="'Outfit', sans-serif" color="white" lineHeight="1">
              {percentage}%
            </Text>
            <Text fontSize="2xs" color="#64748b">
              completado
            </Text>
          </Box>
        </Box>

        {/* Evaluation list */}
        <Box flex={1} w="100%">
          <Text fontSize="sm" color="#94a3b8" mb={3}>
            {completedCount}/{totalCount} evaluaciones completadas
          </Text>
          <Box display="flex" flexDirection="column" gap={2.5}>
            {evaluations.map((evaluation) => (
              <Box
                key={evaluation.id}
                display="flex"
                alignItems="center"
                gap={3}
                px={3}
                py={2}
                borderRadius="lg"
                bg={evaluation.completed ? 'rgba(34, 197, 94, 0.08)' : 'rgba(30, 41, 59, 0.3)'}
                border="1px solid"
                borderColor={evaluation.completed ? 'rgba(34, 197, 94, 0.2)' : 'rgba(51, 65, 85, 0.3)'}
              >
                {evaluation.completed ? (
                  <CheckCircle size={18} color="#4ade80" />
                ) : (
                  <Circle size={18} color="#475569" />
                )}
                <Text
                  fontSize="sm"
                  color={evaluation.completed ? '#e2e8f0' : '#64748b'}
                  fontWeight={evaluation.completed ? 'medium' : 'normal'}
                >
                  {evaluation.label}
                </Text>
                {evaluation.completed && (
                  <Text fontSize="xs" color="#4ade80" ml="auto">
                    Completada
                  </Text>
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </GlassPanel>
  )
}
