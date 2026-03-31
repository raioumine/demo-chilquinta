'use client'

import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { CheckCircle, ArrowLeft } from 'lucide-react'

interface CompletionViewProps {
  totalQuestions: number
  evaluateeName?: string
  onBackToList: () => void
}

export const CompletionView = ({
  totalQuestions,
  evaluateeName,
  onBackToList,
}: CompletionViewProps) => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minH="60vh"
      px={4}
    >
      <GlassPanel
        p={{ base: 8, md: 12 }}
        maxW="500px"
        w="100%"
        textAlign="center"
        animation="fadeIn 0.6s ease-out"
      >
        {/* Green checkmark */}
        <Box
          display="flex"
          justifyContent="center"
          mb={6}
        >
          <Box
            p={4}
            borderRadius="full"
            bg="rgba(34, 197, 94, 0.15)"
            border="2px solid"
            borderColor="rgba(34, 197, 94, 0.3)"
            animation="fadeIn 0.8s ease-out"
          >
            <CheckCircle size={56} color="#4ade80" strokeWidth={1.5} />
          </Box>
        </Box>

        {/* Heading */}
        <Text
          fontSize={{ base: '2xl', md: '3xl' }}
          fontWeight="bold"
          fontFamily="'Outfit', sans-serif"
          bgGradient="to-r"
          gradientFrom="#22c55e"
          gradientTo="#00B4D8"
          bgClip="text"
          mb={3}
        >
          ¡Evaluación Completada!
        </Text>

        {/* Summary */}
        <Text fontSize="md" color="#94a3b8" mb={2}>
          Has respondido las {totalQuestions} preguntas exitosamente.
        </Text>
        {evaluateeName && (
          <Text fontSize="sm" color="#64748b" mb={6}>
            Evaluación para: <Text as="span" color="#e2e8f0" fontWeight="medium">{evaluateeName}</Text>
          </Text>
        )}

        {/* Stats summary */}
        <Box
          display="flex"
          justifyContent="center"
          gap={6}
          mb={8}
          p={4}
          borderRadius="xl"
          bg="rgba(30, 41, 59, 0.3)"
          border="1px solid"
          borderColor="rgba(51, 65, 85, 0.3)"
        >
          <Box textAlign="center">
            <Text fontSize="2xl" fontWeight="bold" color="white" fontFamily="'Outfit', sans-serif">
              {totalQuestions}
            </Text>
            <Text fontSize="xs" color="#64748b">Preguntas</Text>
          </Box>
          <Box w="1px" bg="rgba(51, 65, 85, 0.5)" />
          <Box textAlign="center">
            <Text fontSize="2xl" fontWeight="bold" color="#4ade80" fontFamily="'Outfit', sans-serif">
              100%
            </Text>
            <Text fontSize="xs" color="#64748b">Completado</Text>
          </Box>
        </Box>

        {/* Back button */}
        <Box
          as="button"
          onClick={onBackToList}
          display="inline-flex"
          alignItems="center"
          gap={2}
          px={6}
          py={3}
          borderRadius="xl"
          fontSize="sm"
          fontWeight="semibold"
          bg="#00B4D8"
          color="white"
          cursor="pointer"
          transition="all 0.2s ease"
          _hover={{
            bg: '#0891b2',
            transform: 'translateY(-1px)',
            shadow: '0 4px 14px rgba(0, 180, 216, 0.3)',
          }}
        >
          <ArrowLeft size={16} />
          Volver a Mis Evaluaciones
        </Box>
      </GlassPanel>
    </Box>
  )
}
