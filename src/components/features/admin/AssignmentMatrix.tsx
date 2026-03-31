'use client'

import { useState } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { Grid3x3 } from 'lucide-react'

type RelationType = 'self' | 'boss' | 'peer' | null

interface Assignment {
  evaluatorId: string
  evaluateeId: string
  type: RelationType
}

interface Person {
  id: string
  name: string
}

interface AssignmentMatrixProps {
  evaluators: Person[]
  evaluatees: Person[]
  assignments: Assignment[]
  onToggle: (evaluatorId: string, evaluateeId: string, type: RelationType) => void
}

const typeConfig: Record<string, { bg: string; color: string; label: string }> = {
  self: { bg: 'rgba(168, 85, 247, 0.25)', color: '#0054A6', label: 'Auto' },
  boss: { bg: 'rgba(0, 180, 216, 0.25)', color: '#00B4D8', label: 'Jefe' },
  peer: { bg: 'rgba(34, 197, 94, 0.25)', color: '#4ade80', label: 'Par' },
}

const cycleOrder: RelationType[] = [null, 'self', 'boss', 'peer']

export const AssignmentMatrix = ({
  evaluators,
  evaluatees,
  assignments,
  onToggle,
}: AssignmentMatrixProps) => {
  const [hoveredCell, setHoveredCell] = useState<string | null>(null)

  const getAssignment = (evaluatorId: string, evaluateeId: string): RelationType => {
    const found = assignments.find(
      (a) => a.evaluatorId === evaluatorId && a.evaluateeId === evaluateeId
    )
    return found?.type ?? null
  }

  const handleCellClick = (evaluatorId: string, evaluateeId: string) => {
    const current = getAssignment(evaluatorId, evaluateeId)
    const currentIdx = cycleOrder.indexOf(current)
    const nextType = cycleOrder[(currentIdx + 1) % cycleOrder.length]
    onToggle(evaluatorId, evaluateeId, nextType)
  }

  return (
    <GlassPanel p={0} overflow="hidden">
      <Box p={5} borderBottom="1px solid" borderColor="rgba(51, 65, 85, 0.3)">
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Grid3x3 size={20} color="#00B4D8" />
          <Text fontSize="lg" fontWeight="bold" fontFamily="'Outfit', sans-serif" color="white">
            Matriz de Asignaciones
          </Text>
        </Box>

        {/* Legend */}
        <Box display="flex" gap={4} flexWrap="wrap">
          {Object.entries(typeConfig).map(([key, cfg]) => (
            <Box key={key} display="flex" alignItems="center" gap={1.5}>
              <Box w={3} h={3} borderRadius="sm" bg={cfg.bg} border="1px solid" borderColor={cfg.color} />
              <Text fontSize="xs" color="#94a3b8">{cfg.label}</Text>
            </Box>
          ))}
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box w={3} h={3} borderRadius="sm" bg="rgba(30, 41, 59, 0.3)" border="1px solid" borderColor="rgba(51, 65, 85, 0.3)" />
            <Text fontSize="xs" color="#94a3b8">Sin asignar</Text>
          </Box>
        </Box>
      </Box>

      <Box overflowX="auto" p={4}>
        <Box as="table" w="100%">
          <Box as="thead">
            <Box as="tr">
              <Box
                as="th"
                px={3}
                py={2}
                textAlign="left"
                fontSize="xs"
                color="#475569"
                fontWeight="semibold"
                minW="140px"
                position="sticky"
                left={0}
                bg="bg.surface"
                zIndex={1}
              >
                Evaluador / Evaluado
              </Box>
              {evaluatees.map((person) => (
                <Box
                  as="th"
                  key={person.id}
                  px={2}
                  py={2}
                  textAlign="center"
                  fontSize="xs"
                  color="#94a3b8"
                  fontWeight="medium"
                  minW="80px"
                >
                  <Text
                    css={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                      transform: 'rotate(180deg)',
                    }}
                    display="inline-block"
                    maxH="100px"
                    overflow="hidden"
                    textOverflow="ellipsis"
                  >
                    {person.name}
                  </Text>
                </Box>
              ))}
            </Box>
          </Box>
          <Box as="tbody">
            {evaluators.map((evaluator) => (
              <Box
                as="tr"
                key={evaluator.id}
                _hover={{ bg: 'rgba(30, 41, 59, 0.2)' }}
              >
                <Box
                  as="td"
                  px={3}
                  py={2}
                  fontSize="sm"
                  color="white"
                  fontWeight="medium"
                  position="sticky"
                  left={0}
                  bg="bg.surface"
                  zIndex={1}
                  borderRight="1px solid"
                  borderColor="rgba(51, 65, 85, 0.2)"
                >
                  {evaluator.name}
                </Box>
                {evaluatees.map((evaluatee) => {
                  const cellKey = `${evaluator.id}-${evaluatee.id}`
                  const type = getAssignment(evaluator.id, evaluatee.id)
                  const config = type ? typeConfig[type] : null
                  const isHovered = hoveredCell === cellKey

                  return (
                    <Box
                      as="td"
                      key={evaluatee.id}
                      px={1}
                      py={1}
                      textAlign="center"
                    >
                      <Box
                        as="button"
                        onClick={() => handleCellClick(evaluator.id, evaluatee.id)}
                        onMouseEnter={() => setHoveredCell(cellKey)}
                        onMouseLeave={() => setHoveredCell(null)}
                        w="100%"
                        minW="60px"
                        h={{ base: '44px', md: '36px' }}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        borderRadius="md"
                        cursor="pointer"
                        transition="all 0.15s ease"
                        bg={config ? config.bg : 'rgba(30, 41, 59, 0.15)'}
                        border="1px solid"
                        borderColor={
                          config
                            ? `color-mix(in srgb, ${config.color} 40%, transparent)`
                            : isHovered
                              ? 'rgba(100, 116, 139, 0.3)'
                              : 'rgba(51, 65, 85, 0.15)'
                        }
                        _hover={{
                          transform: 'scale(1.05)',
                          shadow: 'sm',
                        }}
                      >
                        {config && (
                          <Text fontSize="2xs" fontWeight="bold" color={config.color}>
                            {config.label}
                          </Text>
                        )}
                      </Box>
                    </Box>
                  )
                })}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </GlassPanel>
  )
}
