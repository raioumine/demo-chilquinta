'use client'

import { Box, Flex, Text, VStack, HStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ChevronLeft,
  ChevronRight,
  UserCircle,
  CheckCircle2,
  Send,
  ArrowLeft,
  Star,
} from 'lucide-react'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import type { Question } from '@/types/evaluation'

const surveyQuestions: Question[] = [
  { id: 1, category: 'Visión Estratégica', text: '¿Demuestra capacidad para anticipar tendencias y oportunidades del entorno?' },
  { id: 2, category: 'Visión Estratégica', text: '¿Comunica una visión inspiradora que motiva al equipo hacia metas comunes?' },
  { id: 3, category: 'Inteligencia Emocional', text: '¿Gestiona adecuadamente sus emociones en situaciones de presión?' },
  { id: 4, category: 'Inteligencia Emocional', text: '¿Fomenta un entorno de seguridad psicológica donde las personas pueden expresar ideas sin temor?' },
  { id: 5, category: 'Mentoring', text: '¿Proporciona retroalimentación constructiva y oportuna?' },
  { id: 6, category: 'Ejecución y Agilidad', text: '¿Toma decisiones de manera oportuna y efectiva, incluso con información incompleta?' },
  { id: 7, category: 'Comunicación de Impacto', text: '¿Comunica ideas de forma clara, concisa y persuasiva, adaptando su estilo según la audiencia?' },
]

const likertLabels = [
  { value: 1, key: 'never' },
  { value: 2, key: 'rarely' },
  { value: 3, key: 'sometimes' },
  { value: 4, key: 'often' },
  { value: 5, key: 'always' },
]

const likertText: Record<number, string> = {
  1: 'Nunca',
  2: 'Rara vez',
  3: 'A veces',
  4: 'Frecuentemente',
  5: 'Siempre',
}

const categoryColors: Record<string, string> = {
  'Visión Estratégica': 'blue.500',
  'Inteligencia Emocional': 'cyan.500',
  'Mentoring': 'green.400',
  'Ejecución y Agilidad': 'orange.400',
  'Comunicación de Impacto': 'amber.400',
}

const evaluateeInfo: Record<string, { name: string; role: string; type: string; status: 'completed' | 'pending' | 'in_progress' }> = {
  '1': { name: 'Juan Díaz', role: 'Gerente de Proyectos', type: 'Autoevaluación', status: 'completed' },
  '2': { name: 'María González', role: 'Directora de Operaciones', type: 'Jefatura', status: 'pending' },
  '3': { name: 'Carlos Rojas', role: 'Líder de Equipo', type: 'Par', status: 'in_progress' },
  '4': { name: 'Ana Morales', role: 'Coordinadora de Innovación', type: 'Par', status: 'pending' },
  '5': { name: 'Pedro Soto', role: 'Jefe de Desarrollo', type: 'Jefatura', status: 'pending' },
  '6': { name: 'Laura Campos', role: 'Analista Senior', type: 'Par', status: 'in_progress' },
}

/* Mock answers for completed evaluations */
const completedAnswers: Record<string, Record<number, number>> = {
  '1': { 1: 4, 2: 5, 3: 3, 4: 4, 5: 5, 6: 4, 7: 3 },
}

export default function SurveyClient({ id }: { id: string }) {
  const { t } = useTranslation()
  const router = useRouter()
  const evalId = id

  const evaluatee = evaluateeInfo[evalId] || { name: 'Evaluado', role: 'Rol', type: 'Par', status: 'pending' }
  const isAlreadyCompleted = evaluatee.status === 'completed' && completedAnswers[evalId]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>(
    isAlreadyCompleted ? completedAnswers[evalId] : {}
  )
  const [isCompleted, setIsCompleted] = useState(false)

  const question = surveyQuestions[currentIndex]
  const totalQuestions = surveyQuestions.length
  const progress = ((Object.keys(answers).length) / totalQuestions) * 100
  const catColor = categoryColors[question?.category] || 'blue.500'

  const handleAnswer = (value: number) => {
    if (isAlreadyCompleted) return
    setAnswers((prev) => ({ ...prev, [question.id]: value }))
  }

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) setCurrentIndex(currentIndex + 1)
  }

  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
  }

  const handleSubmit = () => {
    console.log('Submitting evaluation:', { evalId, answers })
    setIsCompleted(true)
  }

  const isLastQuestion = currentIndex === totalQuestions - 1
  const allAnswered = Object.keys(answers).length === totalQuestions

  /* ── Detail view for completed evaluations ─────────────── */
  if (isAlreadyCompleted) {
    const mockAnswers = completedAnswers[evalId]
    const avgScore = Object.values(mockAnswers).reduce((a, b) => a + b, 0) / Object.values(mockAnswers).length

    // Group by category
    const grouped: Record<string, { question: Question; answer: number }[]> = {}
    surveyQuestions.forEach((q) => {
      if (!grouped[q.category]) grouped[q.category] = []
      grouped[q.category].push({ question: q, answer: mockAnswers[q.id] })
    })

    return (
      <Shell>
        <Header
          title={`Detalle: ${evaluatee.name}`}
          breadcrumbs={[t('nav.evaluations'), evaluatee.name, 'Detalle']}
        />
        <Box p="6" maxW="800px" mx="auto">
          {/* Back button */}
          <Box
            as="button"
            onClick={() => router.push('/evaluaciones')}
            display="flex"
            alignItems="center"
            gap="2"
            mb="5"
            color="fg.muted"
            fontSize="sm"
            cursor="pointer"
            _hover={{ color: 'blue.500' }}
            transition="color 0.2s"
          >
            <ArrowLeft size={16} />
            Volver a evaluaciones
          </Box>

          {/* Evaluatee header */}
          <GlassPanel p="5" mb="5">
            <Flex alignItems="center" gap="4">
              <Flex w="12" h="12" borderRadius="full" bg="green.500/15" alignItems="center" justifyContent="center" flexShrink={0}>
                <CheckCircle2 size={28} color="var(--chakra-colors-green-400)" />
              </Flex>
              <Box flex="1">
                <Text fontSize="md" fontWeight="700" fontFamily="heading" color="heading.primary">
                  {evaluatee.name}
                </Text>
                <Text fontSize="sm" color="fg.muted">
                  {evaluatee.role} &middot; {evaluatee.type}
                </Text>
              </Box>
              <Box textAlign="right">
                <Text fontSize="2xl" fontWeight="800" fontFamily="heading" color="blue.500">
                  {avgScore.toFixed(1)}
                </Text>
                <Text fontSize="xs" color="fg.muted">Promedio</Text>
              </Box>
            </Flex>
          </GlassPanel>

          {/* Summary bar */}
          <GlassPanel p="4" mb="6">
            <Flex gap="6" flexWrap="wrap">
              <Box>
                <Text fontSize="xs" color="fg.muted">Preguntas</Text>
                <Text fontSize="sm" fontWeight="700" color="heading.primary">{totalQuestions}</Text>
              </Box>
              <Box>
                <Text fontSize="xs" color="fg.muted">Completada</Text>
                <Text fontSize="sm" fontWeight="700" color="green.400">08 Mar 2026</Text>
              </Box>
              <Box>
                <Text fontSize="xs" color="fg.muted">Promedio</Text>
                <Text fontSize="sm" fontWeight="700" color="blue.500">{avgScore.toFixed(1)} / 5.0</Text>
              </Box>
            </Flex>
          </GlassPanel>

          {/* Questions grouped by category */}
          <VStack gap="5" align="stretch">
            {Object.entries(grouped).map(([category, items]) => {
              const catAvg = items.reduce((sum, i) => sum + i.answer, 0) / items.length
              const color = categoryColors[category] || 'blue.500'

              return (
                <GlassPanel key={category} p="5">
                  {/* Category header */}
                  <Flex alignItems="center" justifyContent="space-between" mb="4">
                    <Flex alignItems="center" gap="2">
                      <Box w="3" h="3" borderRadius="full" bg={color} />
                      <Text fontSize="sm" fontWeight="700" color={color}>
                        {category}
                      </Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="700" color="heading.primary">
                      {catAvg.toFixed(1)} / 5.0
                    </Text>
                  </Flex>

                  {/* Questions in this category */}
                  <VStack gap="3" align="stretch">
                    {items.map(({ question: q, answer }) => (
                      <Box
                        key={q.id}
                        p="4"
                        borderRadius="lg"
                        bg="bg.muted/50"
                        border="1px solid"
                        borderColor="border.subtle"
                      >
                        <Text fontSize="sm" color="fg.default" mb="3" lineHeight="tall">
                          {q.text}
                        </Text>
                        <Flex alignItems="center" justifyContent="space-between">
                          {/* Score stars */}
                          <HStack gap="1">
                            {[1, 2, 3, 4, 5].map((v) => (
                              <Star
                                key={v}
                                size={16}
                                fill={v <= answer ? 'var(--chakra-colors-amber-400)' : 'transparent'}
                                color={v <= answer ? 'var(--chakra-colors-amber-400)' : 'var(--chakra-colors-fg-muted)'}
                                strokeWidth={v <= answer ? 0 : 1.5}
                              />
                            ))}
                          </HStack>
                          {/* Score label */}
                          <Flex alignItems="center" gap="2">
                            <Box
                              px="2.5"
                              py="1"
                              borderRadius="full"
                              bg={answer >= 4 ? 'green.500/15' : answer >= 3 ? 'amber.500/15' : 'red.500/15'}
                              color={answer >= 4 ? 'green.400' : answer >= 3 ? 'amber.400' : 'cyan.500'}
                              fontSize="xs"
                              fontWeight="700"
                            >
                              {answer}/5 &middot; {likertText[answer]}
                            </Box>
                          </Flex>
                        </Flex>
                      </Box>
                    ))}
                  </VStack>
                </GlassPanel>
              )
            })}
          </VStack>

          {/* Back button bottom */}
          <Flex justifyContent="center" mt="6">
            <Box
              as="button"
              onClick={() => router.push('/evaluaciones')}
              px="6"
              py="2.5"
              borderRadius="lg"
              border="1px solid"
              borderColor="border.subtle"
              bg="bg.surface"
              color="fg.default"
              fontSize="sm"
              fontWeight="600"
              cursor="pointer"
              transition="all 0.2s"
              _hover={{ borderColor: 'blue.500', color: 'blue.500' }}
              display="flex"
              alignItems="center"
              gap="2"
            >
              <ArrowLeft size={16} />
              Volver a evaluaciones
            </Box>
          </Flex>
        </Box>
      </Shell>
    )
  }

  /* ── Just-submitted completion view ────────────────────── */
  if (isCompleted) {
    return (
      <Shell>
        <Header title={t('survey.completed')} breadcrumbs={[t('nav.evaluations'), evaluatee.name]} />
        <Flex h="calc(100vh - 64px)" alignItems="center" justifyContent="center" p="6">
          <GlassPanel p="10" textAlign="center" maxW="480px" w="100%">
            <VStack gap="5">
              <Flex w="16" h="16" borderRadius="full" bg="green.500/15" alignItems="center" justifyContent="center">
                <CheckCircle2 size={40} color="var(--chakra-colors-green-400)" />
              </Flex>
              <Text fontSize="xl" fontWeight="bold" fontFamily="heading" color="heading.primary">
                {t('survey.completed')}
              </Text>
              <Text fontSize="sm" color="fg.muted">{t('survey.completedMessage')}</Text>
              <Box as="button" onClick={() => router.push('/evaluaciones')} px="6" py="2.5" borderRadius="lg" bg="blue.500" color="white" fontSize="sm" fontWeight="600" cursor="pointer" transition="all 0.2s" _hover={{ opacity: 0.85 }}>
                {t('survey.backToList')}
              </Box>
            </VStack>
          </GlassPanel>
        </Flex>
      </Shell>
    )
  }

  /* ── Survey flow ───────────────────────────────────────── */
  return (
    <Shell>
      <Header title={`${t('survey.evaluating')} ${evaluatee.name}`} breadcrumbs={[t('nav.evaluations'), evaluatee.name, question.category]} />
      <Box p="6" maxW="800px" mx="auto">
        <GlassPanel p="4" mb="6">
          <Flex alignItems="center" gap="3">
            <Flex w="10" h="10" borderRadius="full" bg="bg.muted" alignItems="center" justifyContent="center" flexShrink={0}>
              <UserCircle size={24} color="var(--chakra-colors-fg-muted)" />
            </Flex>
            <Box flex="1">
              <Text fontSize="sm" fontWeight="600" color="fg.default">{evaluatee.name}</Text>
              <Text fontSize="xs" color="fg.muted">{evaluatee.role} &middot; {evaluatee.type}</Text>
            </Box>
            <Text fontSize="sm" fontWeight="600" color="fg.muted">
              {t('survey.question')} {currentIndex + 1} {t('survey.of')} {totalQuestions}
            </Text>
          </Flex>
        </GlassPanel>

        <Box mb="6">
          <Flex justifyContent="space-between" mb="1.5">
            <Text fontSize="xs" color="fg.muted">Progreso</Text>
            <Text fontSize="xs" fontWeight="600" color="blue.500">{Math.round(progress)}%</Text>
          </Flex>
          <Box w="100%" h="2" bg="bg.muted" borderRadius="full" overflow="hidden">
            <Box h="100%" borderRadius="full" bgGradient="to-r" gradientFrom="blue.500" gradientTo="cyan.500" width={`${progress}%`} transition="width 0.4s ease-out" />
          </Box>
        </Box>

        <Flex mb="4">
          <Box px="3" py="1.5" borderRadius="full" bg={`${catColor}/15`}>
            <Text fontSize="xs" fontWeight="600" color={catColor}>{t('survey.category')}: {question.category}</Text>
          </Box>
        </Flex>

        <GlassPanel p="8" mb="6">
          <Text fontSize="lg" fontWeight="600" fontFamily="heading" color="heading.primary" lineHeight="tall">
            {question.text}
          </Text>
        </GlassPanel>

        <VStack gap="3" mb="8">
          {likertLabels.map((item) => {
            const isSelected = answers[question.id] === item.value
            return (
              <Box key={item.value} as="button" onClick={() => handleAnswer(item.value)} w="100%" py="3.5" px="5" borderRadius="xl" border="2px solid" borderColor={isSelected ? 'blue.500' : 'border.subtle'} bg={isSelected ? 'blue.500/15' : 'bg.surface'} color={isSelected ? 'blue.500' : 'fg.default'} fontSize="sm" fontWeight={isSelected ? '600' : '400'} cursor="pointer" transition="all 0.2s" _hover={{ borderColor: isSelected ? 'blue.500' : 'blue.500/50', bg: isSelected ? 'blue.500/15' : 'blue.500/5' }} textAlign="left">
                <HStack gap="3">
                  <Flex w="7" h="7" borderRadius="full" border="2px solid" borderColor={isSelected ? 'blue.500' : 'border.subtle'} bg={isSelected ? 'blue.500' : 'transparent'} alignItems="center" justifyContent="center" flexShrink={0} transition="all 0.2s">
                    <Text fontSize="xs" fontWeight="bold" color={isSelected ? 'white' : 'fg.muted'}>{item.value}</Text>
                  </Flex>
                  <Text>{t(`survey.${item.key}`)}</Text>
                </HStack>
              </Box>
            )
          })}
        </VStack>

        <Flex justifyContent="space-between" gap="4">
          <Box as="button" onClick={handlePrevious} aria-disabled={currentIndex === 0} px="5" py="2.5" borderRadius="lg" border="1px solid" borderColor="border.subtle" bg="bg.surface" color="fg.default" fontSize="sm" fontWeight="500" cursor={currentIndex === 0 ? 'not-allowed' : 'pointer'} opacity={currentIndex === 0 ? 0.4 : 1} transition="all 0.2s" _hover={currentIndex > 0 ? { bg: 'bg.muted' } : {}} display="flex" alignItems="center" gap="2">
            <ChevronLeft size={16} />
            {t('survey.previous')}
          </Box>

          {isLastQuestion ? (
            <Box as="button" onClick={handleSubmit} aria-disabled={!allAnswered} px="6" py="2.5" borderRadius="lg" bgGradient="to-r" gradientFrom="blue.500" gradientTo="cyan.500" color="white" fontSize="sm" fontWeight="600" cursor={allAnswered ? 'pointer' : 'not-allowed'} opacity={allAnswered ? 1 : 0.5} transition="all 0.2s" _hover={allAnswered ? { opacity: 0.9 } : {}} display="flex" alignItems="center" gap="2">
              <Send size={16} />
              {t('survey.submit')}
            </Box>
          ) : (
            <Box as="button" onClick={handleNext} px="5" py="2.5" borderRadius="lg" bg="blue.500" color="white" fontSize="sm" fontWeight="600" cursor="pointer" transition="all 0.2s" _hover={{ opacity: 0.85 }} display="flex" alignItems="center" gap="2">
              {t('survey.next')}
              <ChevronRight size={16} />
            </Box>
          )}
        </Flex>
      </Box>
    </Shell>
  )
}
