'use client'

import { Box, Flex, Text, SimpleGrid, Badge } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import {
  UserCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Eye,
} from 'lucide-react'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import type { EvaluationType, EvaluationStatus } from '@/types/evaluation'

/* ── Mock data ─────────────────────────────────────────────── */
interface PendingEvaluation {
  id: string
  evaluateeName: string
  evaluateeRole: string
  type: EvaluationType
  status: EvaluationStatus
  progress?: number
}

const mockEvaluations: PendingEvaluation[] = [
  {
    id: '1',
    evaluateeName: 'Juan Díaz',
    evaluateeRole: 'Gerente de Proyectos',
    type: 'self',
    status: 'completed',
  },
  {
    id: '2',
    evaluateeName: 'María González',
    evaluateeRole: 'Directora de Operaciones',
    type: 'boss',
    status: 'pending',
  },
  {
    id: '3',
    evaluateeName: 'Carlos Rojas',
    evaluateeRole: 'Líder de Equipo',
    type: 'peer',
    status: 'in_progress',
    progress: 40,
  },
  {
    id: '4',
    evaluateeName: 'Ana Morales',
    evaluateeRole: 'Coordinadora de Innovación',
    type: 'peer',
    status: 'pending',
  },
  {
    id: '5',
    evaluateeName: 'Pedro Soto',
    evaluateeRole: 'Jefe de Desarrollo',
    type: 'boss',
    status: 'pending',
  },
  {
    id: '6',
    evaluateeName: 'Laura Campos',
    evaluateeRole: 'Analista Senior',
    type: 'peer',
    status: 'in_progress',
    progress: 73,
  },
]

const typeConfig: Record<EvaluationType, { color: string; bgColor: string }> = {
  self: { color: 'blue.500', bgColor: 'blue.500/15' },
  boss: { color: 'cyan.500', bgColor: 'cyan.500/15' },
  peer: { color: 'green.400', bgColor: 'green.500/15' },
}

const statusConfig: Record<EvaluationStatus, { color: string; icon: typeof Clock }> = {
  pending: { color: 'orange.400', icon: Clock },
  in_progress: { color: 'blue.500', icon: Loader2 },
  completed: { color: 'green.400', icon: CheckCircle2 },
}

export default function EvaluacionesPage() {
  const { t } = useTranslation()

  return (
    <Shell>
      <Header
        title={t('evaluations.title')}
        breadcrumbs={[t('nav.evaluations'), t('nav.myPending')]}
      />

      <Box p="6" maxW="1200px" mx="auto">
        {/* Summary */}
        <Flex gap="4" mb="6" flexWrap="wrap">
          <GlassPanel px="4" py="2.5">
            <Text fontSize="xs" color="fg.muted">Total</Text>
            <Text fontSize="lg" fontWeight="bold" color="heading.primary">{mockEvaluations.length}</Text>
          </GlassPanel>
          <GlassPanel px="4" py="2.5">
            <Text fontSize="xs" color="fg.muted">Pendientes</Text>
            <Text fontSize="lg" fontWeight="bold" color="orange.400">
              {mockEvaluations.filter((e) => e.status === 'pending').length}
            </Text>
          </GlassPanel>
          <GlassPanel px="4" py="2.5">
            <Text fontSize="xs" color="fg.muted">En Progreso</Text>
            <Text fontSize="lg" fontWeight="bold" color="blue.500">
              {mockEvaluations.filter((e) => e.status === 'in_progress').length}
            </Text>
          </GlassPanel>
          <GlassPanel px="4" py="2.5">
            <Text fontSize="xs" color="fg.muted">Completadas</Text>
            <Text fontSize="lg" fontWeight="bold" color="green.400">
              {mockEvaluations.filter((e) => e.status === 'completed').length}
            </Text>
          </GlassPanel>
        </Flex>

        {/* Evaluation cards */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="5">
          {mockEvaluations.map((ev) => {
            const tConf = typeConfig[ev.type]
            const sConf = statusConfig[ev.status]
            const StatusIcon = sConf.icon

            return (
              <GlassPanel
                key={ev.id}
                p="5"
                _hover={{ transform: 'translateY(-2px)', shadow: 'md' }}
                transition="all 0.2s"
              >
                {/* Evaluatee info */}
                <Flex alignItems="center" gap="3" mb="4">
                  <Flex
                    w="10"
                    h="10"
                    borderRadius="full"
                    bg="bg.muted"
                    alignItems="center"
                    justifyContent="center"
                    flexShrink={0}
                  >
                    <UserCircle size={24} color="var(--chakra-colors-fg-muted)" />
                  </Flex>
                  <Box flex="1" minW="0">
                    <Text fontSize="sm" fontWeight="600" color="fg.default" truncate>
                      {ev.evaluateeName}
                    </Text>
                    <Text fontSize="xs" color="fg.muted" truncate>
                      {ev.evaluateeRole}
                    </Text>
                  </Box>
                </Flex>

                {/* Type & Status badges */}
                <Flex gap="2" mb="4" flexWrap="wrap">
                  <Badge
                    px="2.5"
                    py="1"
                    borderRadius="full"
                    bg={tConf.bgColor}
                    color={tConf.color}
                    fontSize="2xs"
                    fontWeight="600"
                    variant="plain"
                  >
                    {t(`evaluations.${ev.type}`)}
                  </Badge>
                  <Badge
                    px="2.5"
                    py="1"
                    borderRadius="full"
                    bg={`${sConf.color}/15`}
                    color={sConf.color}
                    fontSize="2xs"
                    fontWeight="600"
                    variant="plain"
                  >
                    <Flex alignItems="center" gap="1">
                      <StatusIcon size={12} />
                      {ev.status === 'pending' && t('evaluations.pending')}
                      {ev.status === 'in_progress' && t('evaluations.inProgress')}
                      {ev.status === 'completed' && t('evaluations.completed')}
                    </Flex>
                  </Badge>
                </Flex>

                {/* Progress bar for in-progress */}
                {ev.status === 'in_progress' && ev.progress !== undefined && (
                  <Box mb="4">
                    <Flex justifyContent="space-between" mb="1">
                      <Text fontSize="2xs" color="fg.muted">Progreso</Text>
                      <Text fontSize="2xs" color="blue.500" fontWeight="600">{ev.progress}%</Text>
                    </Flex>
                    <Box w="100%" h="1.5" bg="bg.muted" borderRadius="full" overflow="hidden">
                      <Box
                        h="100%"
                        borderRadius="full"
                        bg="blue.500"
                        width={`${ev.progress}%`}
                        transition="width 0.4s ease-out"
                      />
                    </Box>
                  </Box>
                )}

                {/* Action button */}
                {ev.status !== 'completed' ? (
                  <Link href={`/evaluaciones/${ev.id}`} style={{ textDecoration: 'none' }}>
                    <Flex
                      alignItems="center"
                      justifyContent="center"
                      gap="2"
                      w="100%"
                      h="9"
                      borderRadius="lg"
                      bg={ev.status === 'in_progress' ? 'blue.500/15' : 'blue.500'}
                      color={ev.status === 'in_progress' ? 'blue.500' : 'white'}
                      fontSize="sm"
                      fontWeight="600"
                      cursor="pointer"
                      transition="all 0.2s"
                      _hover={{ opacity: 0.85 }}
                    >
                      {ev.status === 'in_progress' ? t('evaluations.continue') : t('evaluations.start')}
                      <ArrowRight size={16} />
                    </Flex>
                  </Link>
                ) : (
                  <Flex gap="2" w="100%">
                    <Flex
                      alignItems="center"
                      justifyContent="center"
                      gap="2"
                      flex="1"
                      h="9"
                      borderRadius="lg"
                      bg="green.500/10"
                      color="green.400"
                      fontSize="sm"
                      fontWeight="600"
                    >
                      <CheckCircle2 size={16} />
                      {t('evaluations.completed_label')}
                    </Flex>
                    <Link href={`/evaluaciones/${ev.id}`} style={{ textDecoration: 'none' }}>
                      <Flex
                        alignItems="center"
                        justifyContent="center"
                        gap="1.5"
                        h="9"
                        px="4"
                        borderRadius="lg"
                        border="1px solid"
                        borderColor="border.subtle"
                        bg="bg.surface"
                        color="fg.muted"
                        fontSize="sm"
                        fontWeight="500"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{ borderColor: 'blue.500', color: 'blue.500' }}
                      >
                        <Eye size={14} />
                        Detalle
                      </Flex>
                    </Link>
                  </Flex>
                )}
              </GlassPanel>
            )
          })}
        </SimpleGrid>
      </Box>
    </Shell>
  )
}
