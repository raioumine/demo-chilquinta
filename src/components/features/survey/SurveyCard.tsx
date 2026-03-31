'use client'

import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { LikertButton } from '@/components/atoms/LikertButton'

interface SurveyCardProps {
  question: { id: number; category: string; text: string }
  selectedValue?: number
  onSelect: (value: number) => void
}

const categoryColors: Record<string, string> = {
  Estrategia: '#00B4D8',
  'Inteligencia Emocional': '#0054A6',
  Mentoring: '#22c55e',
  Ejecución: '#f59e0b',
  Comunicación: '#3b82f6',
}

const likertLabels: Record<number, string> = {
  1: 'Nunca',
  2: 'Casi nunca',
  3: 'A veces',
  4: 'Casi siempre',
  5: 'Siempre',
}

export const SurveyCard = ({ question, selectedValue, onSelect }: SurveyCardProps) => {
  const catColor = categoryColors[question.category] || '#00B4D8'

  return (
    <GlassPanel p={{ base: 5, md: 8 }}>
      {/* Category badge */}
      <Box
        display="inline-flex"
        alignItems="center"
        px={3}
        py={1}
        borderRadius="full"
        fontSize="xs"
        fontWeight="semibold"
        bg={`color-mix(in srgb, ${catColor} 15%, transparent)`}
        color={catColor}
        border="1px solid"
        borderColor={`color-mix(in srgb, ${catColor} 30%, transparent)`}
        mb={5}
      >
        {question.category}
      </Box>

      {/* Question text */}
      <Text
        fontSize={{ base: 'lg', md: 'xl' }}
        fontWeight="medium"
        color="white"
        fontFamily="'Inter', sans-serif"
        lineHeight="tall"
        mb={8}
        fontStyle="italic"
      >
        &ldquo;{question.text}&rdquo;
      </Text>

      {/* Likert scale */}
      <Box>
        <Box
          display="flex"
          flexDirection={{ base: 'column', sm: 'row' }}
          justifyContent="center"
          alignItems="center"
          gap={{ base: 2, sm: 3, md: 4 }}
          role="radiogroup"
          aria-label="Escala de evaluación"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <LikertButton
              key={value}
              value={value}
              label={value === 1 || value === 5 ? likertLabels[value] : undefined}
              isActive={selectedValue === value}
              onClick={() => onSelect(value)}
            />
          ))}
        </Box>

        {/* Labels for mobile */}
        <Box
          display={{ base: 'flex', sm: 'none' }}
          justifyContent="space-between"
          mt={3}
        >
          <Text fontSize="xs" color="#64748b">1 = Nunca</Text>
          <Text fontSize="xs" color="#64748b">5 = Siempre</Text>
        </Box>
      </Box>

      {/* Selected feedback */}
      {selectedValue && (
        <Box mt={4} textAlign="center">
          <Text fontSize="sm" color="#94a3b8">
            Tu respuesta: <Text as="span" color={catColor} fontWeight="semibold">{likertLabels[selectedValue]}</Text>
          </Text>
        </Box>
      )}
    </GlassPanel>
  )
}
