'use client'

import { Box, Text } from '@chakra-ui/react'
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'

interface SurveyNavigationProps {
  currentIndex: number
  totalQuestions: number
  hasAnswer: boolean
  isLastQuestion: boolean
  onPrevious: () => void
  onNext: () => void
  onComplete: () => void
}

export const SurveyNavigation = ({
  currentIndex,
  totalQuestions,
  hasAnswer,
  isLastQuestion,
  onPrevious,
  onNext,
  onComplete,
}: SurveyNavigationProps) => {
  const percentage = totalQuestions > 0
    ? Math.round(((currentIndex + 1) / totalQuestions) * 100)
    : 0
  const isFirstQuestion = currentIndex === 0

  return (
    <Box w="100%">
      {/* Progress bar */}
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Text fontSize="sm" color="#94a3b8">
            Pregunta {currentIndex + 1} / {totalQuestions}
          </Text>
          <Text fontSize="sm" fontWeight="medium" color="#00B4D8">
            {percentage}%
          </Text>
        </Box>
        <Box
          w="100%"
          h="6px"
          bg="rgba(30, 41, 59, 0.6)"
          borderRadius="full"
          overflow="hidden"
        >
          <Box
            h="100%"
            borderRadius="full"
            bgGradient="to-r"
            gradientFrom="#00B4D8"
            gradientTo="#0054A6"
            transition="width 0.4s ease"
            style={{ width: `${percentage}%` }}
          />
        </Box>
      </Box>

      {/* Navigation buttons */}
      <Box display="flex" justifyContent="space-between" alignItems="center" gap={3}>
        <Box
          as="button"
          onClick={onPrevious}
          display="flex"
          alignItems="center"
          gap={2}
          px={5}
          py={3}
          borderRadius="xl"
          fontSize="sm"
          fontWeight="medium"
          border="1px solid"
          borderColor={isFirstQuestion ? 'rgba(51, 65, 85, 0.3)' : 'rgba(100, 116, 139, 0.4)'}
          bg="transparent"
          color={isFirstQuestion ? '#475569' : '#94a3b8'}
          cursor={isFirstQuestion ? 'not-allowed' : 'pointer'}
          opacity={isFirstQuestion ? 0.5 : 1}
          transition="all 0.2s ease"
          _hover={
            isFirstQuestion
              ? {}
              : { bg: 'rgba(30, 41, 59, 0.4)', borderColor: 'rgba(100, 116, 139, 0.6)' }
          }
        >
          <ChevronLeft size={16} />
          Anterior
        </Box>

        {isLastQuestion ? (
          <Box
            as="button"
            onClick={onComplete}
            display="flex"
            alignItems="center"
            gap={2}
            px={6}
            py={3}
            borderRadius="xl"
            fontSize="sm"
            fontWeight="semibold"
            bg={hasAnswer ? '#22c55e' : 'rgba(34, 197, 94, 0.3)'}
            color={hasAnswer ? 'white' : '#64748b'}
            cursor={hasAnswer ? 'pointer' : 'not-allowed'}
            opacity={hasAnswer ? 1 : 0.6}
            transition="all 0.2s ease"
            _hover={
              hasAnswer
                ? { bg: '#16a34a', transform: 'translateY(-1px)', shadow: '0 4px 14px rgba(34, 197, 94, 0.3)' }
                : {}
            }
          >
            <CheckCircle size={16} />
            Completar
          </Box>
        ) : (
          <Box
            as="button"
            onClick={onNext}
            display="flex"
            alignItems="center"
            gap={2}
            px={5}
            py={3}
            borderRadius="xl"
            fontSize="sm"
            fontWeight="medium"
            bg={hasAnswer ? '#00B4D8' : 'rgba(0, 180, 216, 0.3)'}
            color={hasAnswer ? 'white' : '#64748b'}
            cursor={hasAnswer ? 'pointer' : 'not-allowed'}
            opacity={hasAnswer ? 1 : 0.6}
            transition="all 0.2s ease"
            _hover={
              hasAnswer
                ? { bg: '#0891b2', transform: 'translateY(-1px)', shadow: '0 4px 14px rgba(0, 180, 216, 0.3)' }
                : {}
            }
          >
            Siguiente
            <ChevronRight size={16} />
          </Box>
        )}
      </Box>
    </Box>
  )
}
