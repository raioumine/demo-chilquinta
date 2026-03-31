'use client'

import { useState } from 'react'
import { Box, Flex, Text, SimpleGrid, VStack, HStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import {
  Activity,
  Users,
  CheckCircle,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  UserCircle,
  Star,
  CalendarDays,
  ClipboardCheck,
  Send,
  FileText,
  Download,
  Zap,
} from 'lucide-react'
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
  ResponsiveContainer,
} from 'recharts'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { useProfile, PROFILE_INFO } from '@/store/profile-store'

/* -- Admin mock data ------------------------------------------------- */
const kpiData = [
  { key: 'activeEvaluations', value: 3, delta: '+1', icon: Activity, color: 'blue.500' },
  { key: 'participants', value: 45, delta: '+5', icon: Users, color: 'cyan.500' },
  { key: 'completionRate', value: '62%', delta: '+8%', icon: CheckCircle, color: 'green.400' },
  { key: 'pending', value: 17, delta: '-3', icon: Clock, color: 'orange.400' },
]

const recentEvaluations = [
  { name: 'Carlos Muñoz', type: 'Autoevaluación', status: 'completed', date: '2026-03-08', channel: 'Residencial' },
  { name: 'Andrea Fuentes', type: 'Par', status: 'pending', date: '2026-03-09', channel: 'Comercial' },
  { name: 'Jorge Carrasco', type: 'Jefatura', status: 'in_progress', date: '2026-03-10', channel: 'Industrial' },
  { name: 'María Bravo', type: 'Par', status: 'pending', date: '2026-03-10', channel: 'Corporativo' },
  { name: 'Valentina Sáez', type: 'Autoevaluación', status: 'completed', date: '2026-03-07', channel: 'Comercial' },
]

const competencies = [
  { name: 'Prospección y Pipeline', self: 4.2, team: 3.8 },
  { name: 'Diagnóstico y Levantamiento', self: 3.5, team: 4.1 },
  { name: 'Propuesta de Valor', self: 4.0, team: 3.6 },
  { name: 'Manejo de Objeciones', self: 3.8, team: 4.0 },
  { name: 'Negociación y Cierre', self: 4.5, team: 3.9 },
  { name: 'Gestión de Cuentas', self: 3.7, team: 3.5 },
  { name: 'Disciplina de Datos', self: 4.1, team: 4.3 },
  { name: 'Compromiso con Resultados', self: 4.6, team: 4.4 },
]

const statusColors: Record<string, string> = {
  completed: 'green.400',
  pending: 'orange.400',
  in_progress: 'blue.500',
}

const statusLabels: Record<string, string> = {
  completed: 'Completada',
  pending: 'Pendiente',
  in_progress: 'En Progreso',
}

/* -- Radar chart data ------------------------------------------------ */
const radarData = competencies.map(c => ({
  subject: c.name.length > 18 ? c.name.substring(0, 16) + '...' : c.name,
  Auto: c.self,
  Equipo: c.team,
  fullMark: 5,
}))

/* -- Bar chart by channel -------------------------------------------- */
const channelData = [
  { channel: 'Residencial', score: 3.9, color: '#0054A6' },
  { channel: 'Comercial', score: 4.1, color: '#00B4D8' },
  { channel: 'Industrial', score: 4.4, color: '#0054A6' },
  { channel: 'Corporativo', score: 3.6, color: '#00B4D8' },
  { channel: 'Operaciones', score: 4.0, color: '#0054A6' },
]

/* -- User mock data -------------------------------------------------- */
const userPendingEvaluations = [
  { id: '2', name: 'Andrea Fuentes', role: 'Ejecutivo Comercial', type: 'Jefatura', status: 'pending', channel: 'Comercial' },
  { id: '3', name: 'Jorge Carrasco', role: 'Ejecutivo Industrial', type: 'Par', status: 'in_progress', progress: 40, channel: 'Industrial' },
  { id: '4', name: 'Felipe Araya', role: 'Ejecutivo Residencial', type: 'Par', status: 'pending', channel: 'Residencial' },
]

const userCompletedEvaluations = [
  { id: '1', name: 'Carlos Muñoz', role: 'Ejecutivo Residencial', type: 'Autoevaluación', score: 4.1, channel: 'Residencial' },
]

const typeColors: Record<string, { color: string; bg: string }> = {
  Autoevaluación: { color: 'blue.500', bg: 'blue.500/15' },
  Jefatura: { color: 'cyan.500', bg: 'cyan.500/15' },
  Par: { color: 'green.400', bg: 'green.500/15' },
}

/* -- Admin Dashboard ------------------------------------------------- */
function AdminDashboard() {
  const { t } = useTranslation()

  return (
    <Box p="6" maxW="1400px" mx="auto">
      {/* Hero Banner */}
      <Box
        borderRadius="2xl"
        overflow="hidden"
        mb="6"
        position="relative"
        h={{ base: '180px', md: '260px' }}
        bg="blue.500"
      >
        <Box
          position="absolute"
          inset="0"
          bgGradient="to-r"
          gradientFrom="blue.900"
          gradientTo="cyan.600"
          opacity={0.95}
        />
        {/* Electric grid overlay */}
        <Box
          position="absolute"
          inset="0"
          opacity={0.1}
          backgroundImage="radial-gradient(circle at 20% 50%, rgba(255,209,0,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(0,180,216,0.3) 0%, transparent 50%)"
        />
        <Flex
          position="relative"
          h="100%"
          direction="column"
          justifyContent="center"
          px={{ base: 6, md: 10 }}
          gap="2"
        >
          <Flex alignItems="center" gap="3" mb="1">
            <Zap size={32} color="#FFD100" fill="#FFD100" />
            <Text
              fontSize={{ base: '2xl', md: '4xl' }}
              fontWeight="900"
              fontFamily="heading"
              color="white"
              textTransform="uppercase"
              letterSpacing="wider"
              textShadow="0 2px 20px rgba(0,0,0,0.3)"
            >
              Chilquinta Energía
            </Text>
          </Flex>
          <Text fontSize={{ base: 'sm', md: 'lg' }} color="white" fontWeight="500" maxW="500px" opacity={0.9}>
            Plataforma de evaluación de competencias comerciales
          </Text>
          <Flex
            mt="1"
            px="4"
            py="1.5"
            borderRadius="full"
            bg="yellow.400"
            color="black"
            fontSize="xs"
            fontWeight="800"
            textTransform="uppercase"
            letterSpacing="wide"
            w="fit-content"
          >
            Excelencia en Desarrollo Comercial
          </Flex>
        </Flex>
      </Box>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="5" mb="6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon
          return (
            <GlassPanel key={kpi.key} p="5">
              <Flex justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Text fontSize="xs" fontWeight="500" color="fg.muted" mb="1">
                    {t(`dashboard.${kpi.key}`)}
                  </Text>
                  <Text fontSize="2xl" fontWeight="bold" fontFamily="heading" color="heading.primary">
                    {kpi.value}
                  </Text>
                </Box>
                <Flex
                  w="10"
                  h="10"
                  borderRadius="xl"
                  bg={`${kpi.color}/15`}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Icon size={20} color={`var(--chakra-colors-${kpi.color.replace('.', '-')})`} />
                </Flex>
              </Flex>
              <Flex alignItems="center" gap="1" mt="2">
                <ArrowUpRight size={14} color="var(--chakra-colors-green-400)" />
                <Text fontSize="xs" color="green.400" fontWeight="600">
                  {kpi.delta}
                </Text>
                <Text fontSize="xs" color="fg.muted" ml="1">
                  vs. mes anterior
                </Text>
              </Flex>
            </GlassPanel>
          )
        })}
      </SimpleGrid>

      {/* Quick action buttons */}
      <Flex gap="3" mb="6" flexWrap="wrap">
        <Link href="/admin?tab=send" style={{ textDecoration: 'none', flex: 1, minWidth: '200px' }}>
          <Flex
            alignItems="center"
            gap="3"
            p="4"
            borderRadius="xl"
            bgGradient="to-r"
            gradientFrom="blue.500"
            gradientTo="cyan.500"
            color="white"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ opacity: 0.9, transform: 'translateY(-2px)', shadow: 'lg' }}
          >
            <Flex w="10" h="10" borderRadius="lg" bg="white/20" alignItems="center" justifyContent="center" flexShrink={0}>
              <Send size={20} />
            </Flex>
            <Box>
              <Text fontSize="sm" fontWeight="700">Enviar Evaluaciones</Text>
              <Text fontSize="xs" opacity={0.85}>Envío masivo a 45 participantes</Text>
            </Box>
          </Flex>
        </Link>
        <Link href="/pipeline" style={{ textDecoration: 'none', flex: 1, minWidth: '200px' }}>
          <Flex
            alignItems="center"
            gap="3"
            p="4"
            borderRadius="xl"
            border="1px solid"
            borderColor="blue.500/30"
            bg="blue.500/8"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ bg: 'blue.500/15', transform: 'translateY(-2px)', shadow: 'md' }}
          >
            <Flex w="10" h="10" borderRadius="lg" bg="blue.500/15" alignItems="center" justifyContent="center" flexShrink={0}>
              <TrendingUp size={20} color="var(--chakra-colors-blue-500)" />
            </Flex>
            <Box>
              <Text fontSize="sm" fontWeight="700" color="blue.500">Pipeline de Talento</Text>
              <Text fontSize="xs" color="fg.muted">Disposición para promoción</Text>
            </Box>
          </Flex>
        </Link>
        <Link href="/admin?tab=report" style={{ textDecoration: 'none', flex: 1, minWidth: '200px' }}>
          <Flex
            alignItems="center"
            gap="3"
            p="4"
            borderRadius="xl"
            border="1px solid"
            borderColor="orange.500/30"
            bg="orange.500/8"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ bg: 'orange.500/15', transform: 'translateY(-2px)', shadow: 'md' }}
          >
            <Flex w="10" h="10" borderRadius="lg" bg="orange.500/15" alignItems="center" justifyContent="center" flexShrink={0}>
              <FileText size={20} color="var(--chakra-colors-orange-400)" />
            </Flex>
            <Box>
              <Text fontSize="sm" fontWeight="700" color="orange.400">Generar Informe PDF</Text>
              <Text fontSize="xs" color="fg.muted">Informe para consultor</Text>
            </Box>
          </Flex>
        </Link>
        <Link href="/admin?tab=export" style={{ textDecoration: 'none', flex: 1, minWidth: '200px' }}>
          <Flex
            alignItems="center"
            gap="3"
            p="4"
            borderRadius="xl"
            border="1px solid"
            borderColor="border.subtle"
            bg="bg.muted/30"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ bg: 'bg.muted', transform: 'translateY(-2px)', shadow: 'md' }}
          >
            <Flex w="10" h="10" borderRadius="lg" bg="cyan.500/15" alignItems="center" justifyContent="center" flexShrink={0}>
              <Download size={20} color="var(--chakra-colors-cyan-500)" />
            </Flex>
            <Box>
              <Text fontSize="sm" fontWeight="700" color="fg.default">Exportar Resultados</Text>
              <Text fontSize="xs" color="fg.muted">Excel, PDF o CSV</Text>
            </Box>
          </Flex>
        </Link>
      </Flex>

      <Flex gap="6" direction={{ base: 'column', lg: 'row' }}>
        <GlassPanel flex="1" p="6">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
            {t('dashboard.radarTitle')}
          </Text>
          <Box h="340px" w="100%" minH="340px" minW="300px" position="relative">
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <Radar name="Autoevaluación" dataKey="Auto" stroke="#00B4D8" fill="#00B4D8" fillOpacity={0.3} strokeWidth={2} />
                <Radar name="Equipo" dataKey="Equipo" stroke="#0054A6" fill="#0054A6" fillOpacity={0.15} strokeWidth={2} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </Box>
        </GlassPanel>

        <GlassPanel w={{ base: '100%', lg: '380px' }} p="6">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
            {t('dashboard.recentEvaluations')}
          </Text>
          <VStack gap="3" alignItems="stretch">
            {recentEvaluations.map((ev, i) => (
              <Flex
                key={i}
                alignItems="center"
                justifyContent="space-between"
                py="2.5"
                px="3"
                borderRadius="lg"
                bg="bg.muted"
                transition="all 0.2s"
                _hover={{ bg: 'blue.500/8' }}
              >
                <Box>
                  <Text fontSize="sm" fontWeight="500" color="fg.default">
                    {ev.name}
                  </Text>
                  <Text fontSize="xs" color="fg.muted">
                    {ev.type} &middot; {ev.channel} &middot; {ev.date}
                  </Text>
                </Box>
                <Box
                  px="2.5"
                  py="1"
                  borderRadius="full"
                  bg={`${statusColors[ev.status]}/15`}
                >
                  <Text fontSize="2xs" fontWeight="600" color={statusColors[ev.status]}>
                    {statusLabels[ev.status]}
                  </Text>
                </Box>
              </Flex>
            ))}
          </VStack>
        </GlassPanel>
      </Flex>

      <GlassPanel p="6" mt="6">
        <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
          {t('dashboard.overallProgress')}
        </Text>
        <VStack gap="4" alignItems="stretch">
          {competencies.map((comp) => {
            const avg = ((comp.self + comp.team) / 2 / 5) * 100
            return (
              <Box key={comp.name}>
                <Flex justifyContent="space-between" mb="1.5">
                  <Text fontSize="sm" color="fg.default" fontWeight="500">
                    {comp.name}
                  </Text>
                  <HStack gap="3">
                    <Text fontSize="xs" color="cyan.600">
                      Auto: {comp.self.toFixed(1)}
                    </Text>
                    <Text fontSize="xs" color="blue.500">
                      Equipo: {comp.team.toFixed(1)}
                    </Text>
                  </HStack>
                </Flex>
                <Box
                  w="100%"
                  h="2.5"
                  bg="bg.muted"
                  borderRadius="full"
                  overflow="hidden"
                >
                  <Box
                    h="100%"
                    borderRadius="full"
                    bgGradient="to-r"
                    gradientFrom="blue.500"
                    gradientTo="cyan.500"
                    width={`${avg}%`}
                    transition="width 0.6s ease-out"
                  />
                </Box>
              </Box>
            )
          })}
        </VStack>
      </GlassPanel>

      {/* Bar chart by channel */}
      <GlassPanel p="6" mt="6">
        <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
          Score Promedio por Canal
        </Text>
        <Box h="280px" w="100%" minH="280px" minW="300px" position="relative">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={channelData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="channel" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '13px' }}
              />
              <Bar dataKey="score" name="Score Promedio" radius={[8, 8, 0, 0]} fill="#0054A6" barSize={48}>
                {channelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </GlassPanel>
    </Box>
  )
}

/* -- User Dashboard -------------------------------------------------- */
const USER_PATH = [
  { title: 'Residencial', subtitle: 'Ejecutivo Jr.', icon: Zap, tip: 'Domina la venta residencial. Identifica clientes con alto consumo, genera leads y captura datos de contacto para cuentas comerciales.' },
  { title: 'Comercial', subtitle: 'Ejecutivo', icon: TrendingUp, tip: 'Gestiona la cartera comercial. Visitas planificadas, desarrollo de cuentas PyME y forecast semanal con alta precisión.' },
  { title: 'Industrial', subtitle: 'Ejecutivo Sr.', icon: Activity, tip: 'Atiende cuentas industriales de alta demanda. Pipeline 3x tu cuota, visitas estratégicas y análisis de consumo.' },
  { title: 'Corporativo', subtitle: 'Key Account', icon: Star, tip: 'Cuentas corporativas de alto valor. Mapea organigramas, ciclos comerciales de largo plazo, QBR con análisis de riesgos.' },
  { title: 'Gerencia', subtitle: 'Comercial', icon: Users, tip: 'Lidera equipos de ventas. Define estrategia regional, desarrolla talento y supera objetivos de revenue para la compañía.' },
]

const userRadarData = [
  { subject: 'Prospección', score: 4.2, fullMark: 5 },
  { subject: 'Diagnóstico', score: 3.8, fullMark: 5 },
  { subject: 'Prop. Valor', score: 4.0, fullMark: 5 },
  { subject: 'Objeciones', score: 3.5, fullMark: 5 },
  { subject: 'Neg. y Cierre', score: 4.5, fullMark: 5 },
  { subject: 'Gestión Ctas.', score: 3.7, fullMark: 5 },
  { subject: 'Datos', score: 4.1, fullMark: 5 },
  { subject: 'Compromiso', score: 4.6, fullMark: 5 },
]

function UserDashboard() {
  const profileInfo = PROFILE_INFO.user
  const totalAssigned = userPendingEvaluations.length + userCompletedEvaluations.length
  const completed = userCompletedEvaluations.length
  const progressPct = Math.round((completed / totalAssigned) * 100)
  const overallScore = (userRadarData.reduce((sum, d) => sum + d.score, 0) / userRadarData.length).toFixed(1)
  const [showSimulation, setShowSimulation] = useState(false)
  const [selectedStep, setSelectedStep] = useState(0)

  return (
    <Box p="6" maxW="1200px" mx="auto">
      {/* HERO BANNER */}
      <Box
        borderRadius="2xl"
        overflow="hidden"
        mb="6"
        position="relative"
        h={{ base: '200px', md: '280px' }}
        bg="blue.500"
      >
        <Box
          position="absolute"
          inset="0"
          bgGradient="to-r"
          gradientFrom="blue.900"
          gradientTo="cyan.600"
          opacity={0.95}
        />
        <Box
          position="absolute"
          inset="0"
          opacity={0.08}
          backgroundImage="radial-gradient(circle at 15% 60%, rgba(255,209,0,0.4) 0%, transparent 40%), radial-gradient(circle at 85% 30%, rgba(0,180,216,0.4) 0%, transparent 40%)"
        />
        <Flex
          position="relative"
          h="100%"
          direction="column"
          justifyContent="center"
          px={{ base: 6, md: 10 }}
          gap="2"
        >
          <Flex alignItems="center" gap="2">
            <Zap size={18} color="#FFD100" fill="#FFD100" />
            <Text fontSize={{ base: 'sm', md: 'md' }} color="yellow.400" fontWeight="700" textTransform="uppercase" letterSpacing="wider">
              Chilquinta Energía
            </Text>
          </Flex>
          <Text
            fontSize={{ base: '2xl', md: '4xl' }}
            fontWeight="900"
            fontFamily="heading"
            color="white"
            lineHeight="1.1"
            textShadow="0 2px 20px rgba(0,0,0,0.3)"
          >
            Hola, {profileInfo.name.split(' ')[0]}!
          </Text>
          <Text fontSize={{ base: 'sm', md: 'md' }} color="white" opacity={0.9} maxW="500px">
            Bienvenido a tu plataforma de desarrollo profesional. Tu score actual es <strong>{overallScore}/5.0</strong> — sigue avanzando.
          </Text>
          <Flex mt="1" gap="3" alignItems="center">
            <Box px="3" py="1" borderRadius="full" bg="yellow.400" fontSize="xs" fontWeight="800" color="black">
              {profileInfo.channel}
            </Box>
            <Box px="3" py="1" borderRadius="full" bg="white/20" fontSize="xs" fontWeight="600" color="white">
              {profileInfo.role}
            </Box>
          </Flex>
        </Flex>
      </Box>

      {/* CAREER PATH */}
      <GlassPanel p="0" mb="6" overflow="hidden">
        {/* Header */}
        <Box
          h="120px"
          position="relative"
          bg="blue.500"
        >
          <Box position="absolute" inset="0" bgGradient="to-r" gradientFrom="blue.900" gradientTo="cyan.600" opacity={0.95} />
          <Box
            position="absolute"
            inset="0"
            opacity={0.08}
            backgroundImage="radial-gradient(circle at 30% 50%, rgba(255,209,0,0.3) 0%, transparent 50%)"
          />
          <Flex position="relative" h="100%" alignItems="center" justifyContent="space-between" px="6">
            <Box>
              <Flex alignItems="center" gap="2">
                <Zap size={18} color="#FFD100" fill="#FFD100" />
                <Text fontSize="lg" fontWeight="900" fontFamily="heading" color="white" textTransform="uppercase" letterSpacing="wider">
                  Tu Plan de Carrera
                </Text>
              </Flex>
              <Text fontSize="xs" color="white" opacity={0.8}>
                De Ejecutivo Junior a Gerencia Comercial
              </Text>
            </Box>
            <Flex
              as="button"
              alignItems="center"
              gap="2"
              px="4"
              py="2"
              borderRadius="full"
              bg={showSimulation ? 'yellow.400' : 'white/20'}
              color={showSimulation ? 'black' : 'white'}
              fontSize="xs"
              fontWeight="700"
              cursor="pointer"
              transition="all 0.3s"
              _hover={{ transform: 'scale(1.05)', shadow: '0 0 20px rgba(0,84,166,0.4)' }}
              onClick={() => setShowSimulation(!showSimulation)}
              border="1px solid"
              borderColor={showSimulation ? 'yellow.500' : 'white/30'}
            >
              {showSimulation ? 'Cerrar' : 'Simular mi Carrera Profesional'}
            </Flex>
          </Flex>
        </Box>

        {/* Career steps */}
        <Box px="6" py="5">
          <Flex justifyContent="center" alignItems="flex-start" gap={{ base: 2, md: 4 }} flexWrap="wrap">
            {USER_PATH.map((step, i) => {
              const isCurrent = i === 0
              const Icon = step.icon
              return (
                <Flex key={step.title} alignItems="center" gap={{ base: 1, md: 2 }}>
                  <Flex
                    direction="column"
                    alignItems="center"
                    gap="2"
                    cursor={showSimulation ? 'pointer' : 'default'}
                    onClick={() => showSimulation && setSelectedStep(i)}
                    transition="all 0.3s"
                    _hover={showSimulation ? { transform: 'translateY(-4px)' } : {}}
                    style={{
                      animation: isCurrent ? 'pulse 2s ease-in-out infinite' : undefined,
                    }}
                  >
                    <Flex
                      w={{ base: 12, md: 16 }}
                      h={{ base: 12, md: 16 }}
                      borderRadius="full"
                      bg={isCurrent ? 'blue.500' : selectedStep === i && showSimulation ? 'cyan.500' : 'bg.muted'}
                      alignItems="center"
                      justifyContent="center"
                      border="3px solid"
                      borderColor={isCurrent ? 'cyan.400' : selectedStep === i && showSimulation ? 'blue.500' : 'border.subtle'}
                      shadow={isCurrent ? '0 0 25px rgba(0,84,166,0.5)' : selectedStep === i && showSimulation ? '0 0 20px rgba(0,180,216,0.4)' : 'none'}
                      position="relative"
                      transition="all 0.3s"
                    >
                      <Icon size={24} color={isCurrent || (selectedStep === i && showSimulation) ? 'white' : 'var(--chakra-colors-fg-muted)'} />
                      {isCurrent && (
                        <Box
                          position="absolute"
                          bottom="-8px"
                          px="2"
                          py="0.5"
                          borderRadius="full"
                          bg="yellow.400"
                          fontSize="2xs"
                          fontWeight="900"
                          color="black"
                          lineHeight="1"
                          shadow="0 2px 8px rgba(0,0,0,0.2)"
                        >
                          AQUÍ
                        </Box>
                      )}
                    </Flex>
                    <Box textAlign="center" mt="1">
                      <Text
                        fontSize="xs"
                        fontWeight={isCurrent || (selectedStep === i && showSimulation) ? '800' : '600'}
                        color={isCurrent ? 'blue.500' : selectedStep === i && showSimulation ? 'cyan.700' : 'fg.muted'}
                        fontFamily="heading"
                      >
                        {step.title}
                      </Text>
                      <Text fontSize="2xs" color="fg.muted">
                        {step.subtitle}
                      </Text>
                    </Box>
                  </Flex>
                  {i < USER_PATH.length - 1 && (
                    <Box mb="8">
                      <Text fontSize="lg" color={isCurrent ? 'cyan.500' : 'fg.muted'} style={{ animation: isCurrent ? 'bounce-right 1.5s ease-in-out infinite' : undefined }}>
                        {'\u2192'}
                      </Text>
                    </Box>
                  )}
                </Flex>
              )
            })}
          </Flex>

          {/* Simulation tip panel */}
          {showSimulation && (
            <Box
              mt="6"
              p="5"
              borderRadius="xl"
              bgGradient="to-r"
              gradientFrom="blue.500/10"
              gradientTo="cyan.500/10"
              border="1px solid"
              borderColor="blue.500/30"
              style={{ animation: 'fadeSlideUp 0.4s ease-out' }}
            >
              <Flex alignItems="center" gap="3" mb="3">
                {(() => { const Icon = USER_PATH[selectedStep].icon; return <Icon size={24} color="var(--chakra-colors-blue-500)" /> })()}
                <Box>
                  <Text fontSize="md" fontWeight="800" fontFamily="heading" color="heading.primary">
                    {USER_PATH[selectedStep].title}
                  </Text>
                  <Text fontSize="xs" color="fg.muted">{USER_PATH[selectedStep].subtitle}</Text>
                </Box>
                {selectedStep === 0 && (
                  <Box ml="auto" px="3" py="1" borderRadius="full" bg="blue.500" fontSize="2xs" fontWeight="700" color="white">
                    POSICIÓN ACTUAL
                  </Box>
                )}
                {selectedStep > 0 && (
                  <Box ml="auto" px="3" py="1" borderRadius="full" bg="cyan.500" fontSize="2xs" fontWeight="700" color="white">
                    PRÓXIMO NIVEL
                  </Box>
                )}
              </Flex>
              <Box p="4" borderRadius="lg" bg="bg.surface" border="1px solid" borderColor="border.subtle">
                <Text fontSize="xs" fontWeight="700" color="blue.600" mb="1" textTransform="uppercase">
                  Competencias clave para este nivel
                </Text>
                <Text fontSize="sm" color="fg.default" lineHeight="tall">
                  {USER_PATH[selectedStep].tip}
                </Text>
              </Box>
              <Flex gap="2" mt="3" flexWrap="wrap">
                {USER_PATH.map((_, i) => (
                  <Box
                    key={i}
                    as="button"
                    px="3"
                    py="1"
                    borderRadius="full"
                    bg={selectedStep === i ? 'blue.500' : 'bg.muted'}
                    color={selectedStep === i ? 'white' : 'fg.muted'}
                    fontSize="2xs"
                    fontWeight="700"
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{ bg: selectedStep === i ? 'blue.500' : 'blue.500/20' }}
                    onClick={() => setSelectedStep(i)}
                  >
                    {USER_PATH[i].title}
                  </Box>
                ))}
              </Flex>
            </Box>
          )}
        </Box>
      </GlassPanel>

      {/* MAIN CONTENT -- Radar + Stats side by side */}
      <Flex gap="6" direction={{ base: 'column', lg: 'row' }} mb="6">
        {/* Radar Chart */}
        <GlassPanel flex="1" p="6">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="2">
            Mis Competencias Comerciales
          </Text>
          <Text fontSize="xs" color="fg.muted" mb="4">
            Nivel ideal: 4.0 (Avanzado)
          </Text>
          <Box h="300px" w="100%" minH="300px" minW="300px" position="relative">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={userRadarData} cx="50%" cy="50%" outerRadius="70%">
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <Radar dataKey="score" stroke="#0054A6" fill="#0054A6" fillOpacity={0.2} strokeWidth={2} dot={{ fill: '#0054A6', r: 3 }} />
              </RadarChart>
            </ResponsiveContainer>
          </Box>
        </GlassPanel>

        {/* Quick stats + score */}
        <VStack w={{ base: '100%', lg: '320px' }} gap="4">
          <GlassPanel p="5" w="100%">
            <Flex alignItems="center" gap="4">
              <Flex
                w="16"
                h="16"
                borderRadius="full"
                bgGradient="to-br"
                gradientFrom="blue.500"
                gradientTo="cyan.500"
                alignItems="center"
                justifyContent="center"
                shadow="0 4px 20px rgba(0,84,166,0.3)"
              >
                <Text fontSize="2xl" fontWeight="900" color="white">{overallScore}</Text>
              </Flex>
              <Box>
                <Text fontSize="lg" fontWeight="700" color="heading.primary">Score General</Text>
                <Text fontSize="xs" color="fg.muted">Promedio de 8 competencias</Text>
                <Box mt="1" px="2" py="0.5" borderRadius="full" bg="green.500/15" display="inline-block">
                  <Text fontSize="2xs" fontWeight="700" color="green.500">Competente</Text>
                </Box>
              </Box>
            </Flex>
          </GlassPanel>

          <SimpleGrid columns={2} gap="3" w="100%">
            <GlassPanel p="4" textAlign="center">
              <ClipboardCheck size={20} color="var(--chakra-colors-blue-500)" style={{ margin: '0 auto 6px' }} />
              <Text fontSize="xl" fontWeight="bold" color="heading.primary">{completed}/{totalAssigned}</Text>
              <Text fontSize="2xs" color="fg.muted">Evaluaciones</Text>
            </GlassPanel>
            <GlassPanel p="4" textAlign="center">
              <Star size={20} color="var(--chakra-colors-cyan-500)" style={{ margin: '0 auto 6px' }} />
              <Text fontSize="xl" fontWeight="bold" color="heading.primary">{progressPct}%</Text>
              <Text fontSize="2xs" color="fg.muted">Progreso</Text>
            </GlassPanel>
          </SimpleGrid>

          <GlassPanel p="4" w="100%" textAlign="center">
            <CalendarDays size={18} color="var(--chakra-colors-orange-400)" style={{ margin: '0 auto 6px' }} />
            <Text fontSize="sm" fontWeight="700" color="heading.primary">31 Marzo 2026</Text>
            <Text fontSize="2xs" color="fg.muted">Fecha límite evaluación</Text>
          </GlassPanel>
        </VStack>
      </Flex>

      {/* PENDING EVALUATIONS */}
      <GlassPanel p="6" mb="6">
        <Flex alignItems="center" justifyContent="space-between" mb="4">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary">
            Personas que debes evaluar
          </Text>
          <Box px="2.5" py="1" borderRadius="full" bg="orange.500/15">
            <Text fontSize="2xs" fontWeight="600" color="orange.400">
              {userPendingEvaluations.length} pendientes
            </Text>
          </Box>
        </Flex>
        <VStack gap="3" alignItems="stretch">
          {userPendingEvaluations.map((ev) => {
            const tc = typeColors[ev.type] || { color: 'fg.muted', bg: 'bg.muted' }
            return (
              <Flex
                key={ev.id}
                alignItems="center"
                gap="4"
                p="4"
                borderRadius="xl"
                bg="bg.muted"
                border="1px solid"
                borderColor="border.subtle"
                transition="all 0.2s"
                _hover={{ borderColor: 'blue.500/30', transform: 'translateX(4px)' }}
              >
                <Flex
                  w="11"
                  h="11"
                  borderRadius="full"
                  bg={tc.bg}
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                >
                  <UserCircle size={24} color={`var(--chakra-colors-${tc.color.replace('.', '-')})`} />
                </Flex>
                <Box flex="1" minW="0">
                  <Text fontSize="sm" fontWeight="600" color="fg.default">{ev.name}</Text>
                  <Text fontSize="xs" color="fg.muted">{ev.role} &middot; {ev.channel}</Text>
                  <Flex gap="2" mt="1.5" alignItems="center">
                    <Box px="2" py="0.5" borderRadius="full" bg={tc.bg}>
                      <Text fontSize="2xs" fontWeight="600" color={tc.color}>{ev.type}</Text>
                    </Box>
                    {ev.status === 'in_progress' && ev.progress !== undefined && (
                      <Flex alignItems="center" gap="1.5" flex="1">
                        <Box flex="1" h="1.5" bg="bg.muted" borderRadius="full" overflow="hidden" maxW="100px">
                          <Box h="100%" borderRadius="full" bg="blue.500" width={`${ev.progress}%`} />
                        </Box>
                        <Text fontSize="2xs" color="blue.500" fontWeight="600">{ev.progress}%</Text>
                      </Flex>
                    )}
                  </Flex>
                </Box>
                <Link href={`/evaluaciones/${ev.id}`} style={{ textDecoration: 'none' }}>
                  <Flex
                    alignItems="center"
                    justifyContent="center"
                    gap="1.5"
                    px="4"
                    h="9"
                    borderRadius="lg"
                    bg={ev.status === 'in_progress' ? 'blue.500/15' : 'blue.500'}
                    color={ev.status === 'in_progress' ? 'blue.500' : 'white'}
                    fontSize="sm"
                    fontWeight="600"
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{ opacity: 0.85 }}
                    flexShrink={0}
                  >
                    {ev.status === 'in_progress' ? 'Continuar' : 'Evaluar'}
                    <ArrowRight size={14} />
                  </Flex>
                </Link>
              </Flex>
            )
          })}
        </VStack>
      </GlassPanel>

      {/* COMPLETED */}
      {userCompletedEvaluations.length > 0 && (
        <GlassPanel p="6">
          <Text fontSize="md" fontWeight="600" fontFamily="heading" color="heading.primary" mb="4">
            Evaluaciones completadas
          </Text>
          <VStack gap="3" alignItems="stretch">
            {userCompletedEvaluations.map((ev) => {
              return (
                <Flex key={ev.id} alignItems="center" gap="4" p="4" borderRadius="xl" bg="bg.muted" border="1px solid" borderColor="green.500/20">
                  <Flex w="11" h="11" borderRadius="full" bg="green.500/15" alignItems="center" justifyContent="center" flexShrink={0}>
                    <CheckCircle size={24} color="var(--chakra-colors-green-400)" />
                  </Flex>
                  <Box flex="1" minW="0">
                    <Text fontSize="sm" fontWeight="600" color="fg.default">{ev.name}</Text>
                    <Text fontSize="xs" color="fg.muted">{ev.role} &middot; {ev.channel}</Text>
                  </Box>
                  <Flex alignItems="center" gap="1.5">
                    <Star size={16} color="var(--chakra-colors-green-400)" fill="var(--chakra-colors-green-400)" />
                    <Text fontSize="lg" fontWeight="bold" color="green.400">{ev.score}</Text>
                  </Flex>
                </Flex>
              )
            })}
          </VStack>
        </GlassPanel>
      )}
    </Box>
  )
}

/* -- Main Component -------------------------------------------------- */
export default function DashboardPage() {
  const { t } = useTranslation()
  const { isAdmin } = useProfile()

  return (
    <Shell>
      <Header
        title={isAdmin ? t('dashboard.title') : 'Bienvenido'}
        breadcrumbs={isAdmin ? [t('nav.general'), t('nav.dashboard')] : ['Inicio', 'Mi Panel']}
      />
      {isAdmin ? <AdminDashboard /> : <UserDashboard />}
    </Shell>
  )
}
