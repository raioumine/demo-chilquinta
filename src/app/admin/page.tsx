'use client'

import { Box, Flex, Text, VStack, HStack, Input, Badge } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { useState, useRef, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Upload,
  UserPlus,
  Search,
  Edit3,
  Trash2,
  Users,
  Settings,
  FileSpreadsheet,
  Download,
  Send,
  Mail,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  FileText,
  BarChart3,
  Target,
  TrendingUp,
  User as UserIcon,
  Printer,
  FilePlus2,
  Plus,
  GripVertical,
  Star,
} from 'lucide-react'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import type { User } from '@/types/evaluation'

/* ── Mock data (45 users) ──────────────────────────────────── */
const channels = ['Residencial', 'Comercial', 'Industrial', 'Corporativo', 'Operaciones']
const roles = ['Ejecutivo', 'Ejecutivo Sr.', 'Líder Comercial', 'Coordinador', 'Analista', 'Key Account', 'Gerente']

function generateUsers(count: number): User[] {
  const firstNames = ['Juan', 'María', 'Carlos', 'Ana', 'Pedro', 'Laura', 'Diego', 'Sofía', 'Andrés', 'Valentina', 'Roberto', 'Camila', 'Felipe', 'Isabella', 'Matías', 'Francisca', 'Gabriel', 'Catalina', 'Sebastián', 'Javiera', 'Nicolás', 'Constanza', 'Tomás', 'Daniela', 'Alejandro', 'Paula', 'Ignacio', 'Fernanda', 'Martín', 'Andrea', 'Rodrigo', 'Carolina', 'José', 'Rocío', 'Luis', 'Macarena', 'Pablo', 'Natalia', 'Vicente', 'Trinidad', 'Eduardo', 'Bárbara', 'Cristóbal', 'Lorena', 'Maximiliano']
  const lastNames = ['González', 'Rojas', 'Morales', 'Soto', 'Campos', 'Díaz', 'Muñoz', 'López', 'Hernández', 'Pérez', 'Torres', 'Flores', 'Rivera', 'Silva', 'Vargas']

  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
    email: `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@chilquinta.cl`,
    role: roles[i % roles.length],
    channel: channels[i % channels.length],
  }))
}

const mockUsers = generateUsers(45)

/* ── Mock assignment counts ────────────────────────────────── */
const assignmentCounts: Record<string, number> = {}
mockUsers.forEach((u) => {
  assignmentCounts[u.id] = Math.floor(Math.random() * 5) + 1
})

/* ── Component ─────────────────────────────────────────────── */
export default function AdminPageWrapper() {
  return (
    <Suspense fallback={null}>
      <AdminPage />
    </Suspense>
  )
}

function AdminPage() {
  const { t } = useTranslation()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'users' | 'config' | 'export' | 'send' | 'report' | 'create' | 'upload'>('users')
  const [sendingState, setSendingState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [sendProgress, setSendProgress] = useState(0)
  const [sentUsers, setSentUsers] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab === 'config' || tab === 'export' || tab === 'send' || tab === 'report' || tab === 'create' || tab === 'upload') setActiveTab(tab)
  }, [searchParams])

  const handleBulkSend = () => {
    setSendingState('sending')
    setSendProgress(0)
    setSentUsers([])
    const total = mockUsers.length
    let count = 0
    const interval = setInterval(() => {
      count++
      setSendProgress(Math.round((count / total) * 100))
      setSentUsers(prev => [...prev, mockUsers[count - 1]?.name || ''])
      if (count >= total) {
        clearInterval(interval)
        setSendingState('done')
      }
    }, 120)
  }

  const filteredUsers = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.channel.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      console.log('Uploading file:', file.name)
      // CSV/Excel processing will be handled by backend agent
    }
  }

  const tabs = [
    { key: 'users' as const, label: t('adminPanel.users'), icon: Users },
    { key: 'config' as const, label: t('adminPanel.configRelationships'), icon: Settings },
    { key: 'export' as const, label: t('results.downloadExcel'), icon: FileSpreadsheet },
    { key: 'send' as const, label: 'Envío Masivo', icon: Send },
    { key: 'report' as const, label: 'Informe PDF', icon: FileText },
    { key: 'create' as const, label: 'Crear Encuesta', icon: FilePlus2 },
  ]

  return (
    <Shell>
      <Header
        title={t('adminPanel.title')}
        breadcrumbs={[t('nav.admin'), t('nav.manageUsers')]}
      />

      <Box p={{ base: '4', md: '6' }} maxW="1400px" mx="auto">
        {/* Tabs */}
        <Flex gap="2" mb="6" overflowX="auto" pb="2" css={{ '&::-webkit-scrollbar': { height: '4px' }, '&::-webkit-scrollbar-thumb': { background: 'rgba(100,116,139,0.3)', borderRadius: '2px' } }}>
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <Box
                key={tab.key}
                as="button"
                onClick={() => setActiveTab(tab.key)}
                px="4"
                py="2"
                borderRadius="lg"
                bg={isActive ? 'blue.500/15' : 'transparent'}
                color={isActive ? 'blue.500' : 'fg.muted'}
                fontSize="sm"
                fontWeight={isActive ? '600' : '400'}
                cursor="pointer"
                transition="all 0.2s"
                border="1px solid"
                borderColor={isActive ? 'blue.500/30' : 'transparent'}
                _hover={{ bg: isActive ? 'blue.500/15' : 'bg.muted' }}
                display="flex"
                alignItems="center"
                gap="2"
                flexShrink={0}
                whiteSpace="nowrap"
              >
                <Icon size={16} />
                {tab.label}
              </Box>
            )
          })}
        </Flex>

        {activeTab === 'users' && (
          <>
            {/* Toolbar */}
            <Flex gap="3" mb="6" flexWrap="wrap">
              <Flex
                flex="1"
                minW="250px"
                alignItems="center"
                gap="2"
                px="4"
                h="10"
                bg="bg.surface"
                borderRadius="lg"
                border="1px solid"
                borderColor="border.subtle"
              >
                <Search size={16} color="var(--chakra-colors-fg-muted)" />
                <Input
                  variant="flushed"
                  placeholder="Buscar por nombre, correo o departamento..."
                  fontSize="sm"
                  color="fg.default"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  _placeholder={{ color: 'fg.muted' }}
                />
              </Flex>
              <Box
                as="button"
                px="4"
                py="2.5"
                borderRadius="lg"
                bg="blue.500"
                color="white"
                fontSize="sm"
                fontWeight="600"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ opacity: 0.85 }}
                display="flex"
                alignItems="center"
                gap="2"
              >
                <UserPlus size={16} />
                {t('adminPanel.addUser')}
              </Box>
              <Box
                as="button"
                onClick={() => fileInputRef.current?.click()}
                px="4"
                py="2.5"
                borderRadius="lg"
                border="1px solid"
                borderColor="cyan.500/40"
                bg="cyan.500/10"
                color="cyan.600"
                fontSize="sm"
                fontWeight="600"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: 'cyan.500/20' }}
                display="flex"
                alignItems="center"
                gap="2"
              >
                <Upload size={16} />
                {t('adminPanel.importUsers')}
              </Box>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </Flex>

            {/* Summary */}
            <Flex gap="4" mb="6">
              <GlassPanel px="4" py="2.5">
                <Text fontSize="xs" color="fg.muted">Total Usuarios</Text>
                <Text fontSize="lg" fontWeight="bold" color="heading.primary">{mockUsers.length}</Text>
              </GlassPanel>
              <GlassPanel px="4" py="2.5">
                <Text fontSize="xs" color="fg.muted">Departamentos</Text>
                <Text fontSize="lg" fontWeight="bold" color="blue.500">{channels.length}</Text>
              </GlassPanel>
              <GlassPanel px="4" py="2.5">
                <Text fontSize="xs" color="fg.muted">Mostrando</Text>
                <Text fontSize="lg" fontWeight="bold" color="cyan.500">{filteredUsers.length}</Text>
              </GlassPanel>
            </Flex>

            {/* Users table */}
            <GlassPanel overflow="hidden">
             <Box overflowX="auto">
              <Box minW="700px">
              {/* Table header */}
              <Flex
                px="5"
                py="3"
                bg="bg.muted"
                borderBottom="1px solid"
                borderColor="border.subtle"
                gap="4"
              >
                <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                  {t('adminPanel.name')}
                </Text>
                <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                  {t('adminPanel.email')}
                </Text>
                <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                  {t('adminPanel.role')}
                </Text>
                <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                  {t('adminPanel.channel')}
                </Text>
                <Text w="80px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="center">
                  {t('adminPanel.assignments')}
                </Text>
                <Text w="80px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="center">
                  {t('adminPanel.actions')}
                </Text>
              </Flex>

              {/* Table body */}
              <VStack gap="0" alignItems="stretch" maxH="500px" overflowY="auto">
                {filteredUsers.map((user, i) => (
                  <Flex
                    key={user.id}
                    px="5"
                    py="3"
                    gap="4"
                    alignItems="center"
                    borderBottom="1px solid"
                    borderColor="border.subtle"
                    bg={i % 2 === 0 ? 'transparent' : 'bg.muted/50'}
                    transition="all 0.15s"
                    _hover={{ bg: 'blue.500/5' }}
                  >
                    <Flex flex="2" alignItems="center" gap="2.5">
                      <Box
                        w="8"
                        h="8"
                        borderRadius="full"
                        bg="blue.500/15"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexShrink={0}
                      >
                        <Text fontSize="2xs" fontWeight="bold" color="blue.500">
                          {user.name.split(' ').map((n) => n[0]).join('')}
                        </Text>
                      </Box>
                      <Text fontSize="sm" fontWeight="500" color="fg.default" truncate>
                        {user.name}
                      </Text>
                    </Flex>
                    <Text flex="2" fontSize="sm" color="fg.muted" truncate>
                      {user.email}
                    </Text>
                    <Box flex="1">
                      <Badge
                        px="2"
                        py="0.5"
                        borderRadius="md"
                        bg="bg.muted"
                        color="fg.default"
                        fontSize="2xs"
                        fontWeight="500"
                        variant="plain"
                      >
                        {user.role}
                      </Badge>
                    </Box>
                    <Text flex="1" fontSize="sm" color="fg.muted" truncate>
                      {user.channel}
                    </Text>
                    <Box w="80px" textAlign="center">
                      <Badge
                        px="2"
                        py="0.5"
                        borderRadius="full"
                        bg="blue.500/15"
                        color="blue.500"
                        fontSize="2xs"
                        fontWeight="600"
                        variant="plain"
                      >
                        {assignmentCounts[user.id] || 0}
                      </Badge>
                    </Box>
                    <HStack w="80px" justifyContent="center" gap="1">
                      <Box
                        as="button"
                        p="1.5"
                        borderRadius="md"
                        cursor="pointer"
                        color="fg.muted"
                        transition="all 0.15s"
                        _hover={{ bg: 'blue.500/10', color: 'blue.500' }}
                      >
                        <Edit3 size={14} />
                      </Box>
                      <Box
                        as="button"
                        p="1.5"
                        borderRadius="md"
                        cursor="pointer"
                        color="fg.muted"
                        transition="all 0.15s"
                        _hover={{ bg: 'red.500/10', color: 'red.400' }}
                      >
                        <Trash2 size={14} />
                      </Box>
                    </HStack>
                  </Flex>
                ))}
              </VStack>
              </Box>
             </Box>
            </GlassPanel>
          </>
        )}

        {activeTab === 'config' && (
          <VStack gap="5" align="stretch">
            {/* Header */}
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="5">
                <Flex w="12" h="12" borderRadius="xl" bgGradient="to-r" gradientFrom="blue.500" gradientTo="cyan.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <Settings size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Configurar Relaciones de Evaluación
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Carga masiva de participantes y sus relaciones (jefatura, pares) vía archivo
                  </Text>
                </Box>
              </Flex>

              {/* Upload area */}
              <Box
                p="8"
                borderRadius="xl"
                border="2px dashed"
                borderColor="blue.500/40"
                bg="blue.500/5"
                textAlign="center"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ borderColor: 'blue.400', bg: 'blue.500/10' }}
                onClick={() => fileInputRef.current?.click()}
                mb="5"
              >
                <Flex justifyContent="center" mb="3">
                  <Flex w="14" h="14" borderRadius="xl" bg="blue.500/15" alignItems="center" justifyContent="center">
                    <Upload size={28} color="var(--chakra-colors-purple-400)" />
                  </Flex>
                </Flex>
                <Text fontSize="sm" fontWeight="600" color="fg.default" mb="1">
                  Arrastra un archivo o haz clic para seleccionar
                </Text>
                <Text fontSize="xs" color="fg.muted" mb="3">
                  Formatos aceptados: .xlsx, .csv, .pdf
                </Text>
                <Flex justifyContent="center" gap="2">
                  <Box px="3" py="1" borderRadius="full" bg="green.500/15">
                    <Text fontSize="2xs" fontWeight="600" color="green.400">Excel (.xlsx)</Text>
                  </Box>
                  <Box px="3" py="1" borderRadius="full" bg="yellow.500/15">
                    <Text fontSize="2xs" fontWeight="600" color="yellow.500">CSV (.csv)</Text>
                  </Box>
                  <Box px="3" py="1" borderRadius="full" bg="orange.500/15">
                    <Text fontSize="2xs" fontWeight="600" color="orange.400">PDF (.pdf)</Text>
                  </Box>
                </Flex>
              </Box>

              {/* Expected format */}
              <GlassPanel p="4" mb="5">
                <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Formato esperado del archivo</Text>
                <Box borderRadius="md" overflow="hidden" border="1px solid" borderColor="border.subtle">
                  <Flex bg="bg.muted" px="3" py="2">
                    <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted">Evaluado</Text>
                    <Text flex="2" fontSize="xs" fontWeight="700" color="fg.muted">Email</Text>
                    <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted">Jefe</Text>
                    <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted">Par 1</Text>
                    <Text flex="1" fontSize="xs" fontWeight="700" color="fg.muted">Par 2</Text>
                  </Flex>
                  {[
                    { name: 'Carolina Méndez', email: 'carolina.mendez@empresa.cl', boss: 'Valentina Rojas', peer1: 'Sebastián Muñoz', peer2: 'Andrés Fuentes' },
                    { name: 'Andrés Fuentes', email: 'andres.fuentes@empresa.cl', boss: 'Carolina Méndez', peer1: 'Felipe Contreras', peer2: 'Matías Herrera' },
                    { name: 'Valentina Rojas', email: 'valentina.rojas@empresa.cl', boss: 'Carolina Méndez', peer1: 'Isidora Lagos', peer2: 'Francisca Silva' },
                  ].map((row, i) => (
                    <Flex key={i} px="3" py="2" borderTop="1px solid" borderColor="border.subtle" bg={i % 2 === 0 ? 'transparent' : 'bg.muted/30'}>
                      <Text flex="2" fontSize="xs" color="fg.default" fontWeight="500">{row.name}</Text>
                      <Text flex="2" fontSize="xs" color="fg.muted">{row.email}</Text>
                      <Text flex="1" fontSize="xs" color="cyan.500" fontWeight="500">{row.boss}</Text>
                      <Text flex="1" fontSize="xs" color="green.400" fontWeight="500">{row.peer1}</Text>
                      <Text flex="1" fontSize="xs" color="green.400" fontWeight="500">{row.peer2}</Text>
                    </Flex>
                  ))}
                  <Flex px="3" py="1.5" borderTop="1px solid" borderColor="border.subtle" bg="bg.muted/30">
                    <Text fontSize="2xs" color="fg.muted">... (45 filas en total)</Text>
                  </Flex>
                </Box>
              </GlassPanel>

              {/* Download template */}
              <Flex gap="3">
                <Box as="button" flex="1" py="3" borderRadius="lg" border="1px solid" borderColor="green.500/40" bg="green.500/10" color="green.400" fontSize="sm" fontWeight="600" cursor="pointer" transition="all 0.2s" _hover={{ bg: 'green.500/20' }} display="flex" alignItems="center" justifyContent="center" gap="2">
                  <Download size={16} />
                  Descargar plantilla Excel
                </Box>
                <Box as="button" flex="1" py="3" borderRadius="lg" border="1px solid" borderColor="yellow.500/40" bg="yellow.500/10" color="yellow.500" fontSize="sm" fontWeight="600" cursor="pointer" transition="all 0.2s" _hover={{ bg: 'yellow.500/20' }} display="flex" alignItems="center" justifyContent="center" gap="2">
                  <Download size={16} />
                  Descargar plantilla CSV
                </Box>
              </Flex>
            </GlassPanel>

            {/* Current relationships summary */}
            <GlassPanel p="6">
              <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="4">Relaciones actuales cargadas</Text>
              <Flex gap="4" mb="4" flexWrap="wrap">
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Participantes</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="heading.primary">45</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Autoevaluaciones</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="blue.500">45</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Eval. Jefatura</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="cyan.500">45</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Eval. Pares</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="green.400">90</Text>
                </Box>
              </Flex>
              <Box p="3" borderRadius="lg" bg="green.500/10" border="1px solid" borderColor="green.500/30">
                <Flex alignItems="center" gap="2">
                  <CheckCircle2 size={16} color="var(--chakra-colors-green-400)" />
                  <Text fontSize="sm" fontWeight="600" color="green.400">Todas las relaciones están configuradas correctamente</Text>
                </Flex>
                <Text fontSize="xs" color="fg.muted" mt="1">
                  180 evaluaciones totales (45 auto + 45 jefatura + 90 pares) — Última carga: 8 Mar 2026
                </Text>
              </Box>
            </GlassPanel>
          </VStack>
        )}

        {activeTab === 'export' && (
          <VStack gap="5" align="stretch">
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="5">
                <Flex w="12" h="12" borderRadius="xl" bgGradient="to-r" gradientFrom="green.500" gradientTo="emerald.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <FileSpreadsheet size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Exportar Resultados
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Descarga los resultados en múltiples formatos para análisis externo
                  </Text>
                </Box>
              </Flex>

              {/* Export format options */}
              <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Formato de exportación</Text>
              <Flex gap="3" mb="5" flexWrap="wrap">
                {[
                  { label: 'Excel (.xlsx)', desc: '3 hojas: Resumen, Detalle, Brechas', color: 'green', icon: FileSpreadsheet },
                  { label: 'PDF Consolidado', desc: 'Informe completo con gráficos', color: 'orange', icon: FileText },
                  { label: 'CSV (.csv)', desc: 'Datos crudos para análisis', color: 'cyan', icon: Download },
                ].map((fmt, i) => {
                  const FmtIcon = fmt.icon
                  return (
                    <Box
                      key={i}
                      flex="1"
                      minW="200px"
                      p="4"
                      borderRadius="xl"
                      border="2px solid"
                      borderColor={i === 0 ? `${fmt.color}.500/40` : 'border.subtle'}
                      bg={i === 0 ? `${fmt.color}.500/8` : 'transparent'}
                      cursor="pointer"
                      transition="all 0.2s"
                      _hover={{ borderColor: `${fmt.color}.500/40`, bg: `${fmt.color}.500/5` }}
                    >
                      <Flex alignItems="center" gap="2" mb="2">
                        <FmtIcon size={18} color={`var(--chakra-colors-${fmt.color}-400)`} />
                        <Text fontSize="sm" fontWeight="600" color="fg.default">{fmt.label}</Text>
                      </Flex>
                      <Text fontSize="xs" color="fg.muted">{fmt.desc}</Text>
                    </Box>
                  )
                })}
              </Flex>

              {/* What's included */}
              <GlassPanel p="4" mb="5">
                <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Contenido del archivo</Text>
                <VStack gap="2" align="stretch">
                  {[
                    { label: 'Hoja 1 — Resumen', desc: 'Promedio por competencia (auto, jefatura, pares, brecha) para cada evaluado', color: 'yellow.500' },
                    { label: 'Hoja 2 — Detalle', desc: 'Cada respuesta individual: evaluador, evaluado, tipo, pregunta, puntaje', color: 'cyan.500' },
                    { label: 'Hoja 3 — Brechas', desc: 'Análisis de brechas auto vs equipo, ordenadas de mayor a menor', color: 'orange.400' },
                  ].map((sheet, i) => (
                    <Flex key={i} alignItems="center" gap="3" p="3" borderRadius="lg" bg="bg.muted/30">
                      <Box w="3" h="3" borderRadius="full" bg={sheet.color} flexShrink={0} />
                      <Box>
                        <Text fontSize="sm" fontWeight="600" color="fg.default">{sheet.label}</Text>
                        <Text fontSize="xs" color="fg.muted">{sheet.desc}</Text>
                      </Box>
                    </Flex>
                  ))}
                </VStack>
              </GlassPanel>

              {/* Stats */}
              <Flex gap="4" mb="5" flexWrap="wrap">
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Evaluaciones completadas</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="green.400">112/180</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Tasa de completitud</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="blue.500">62%</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="130px">
                  <Text fontSize="xs" color="fg.muted">Respuestas totales</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="blue.500">1,680</Text>
                </Box>
              </Flex>

              {/* Download buttons */}
              <Flex gap="3">
                <Box as="button" flex="1" py="3.5" borderRadius="xl" bg="green.500" color="white" fontSize="sm" fontWeight="700" cursor="pointer" transition="all 0.2s" _hover={{ opacity: 0.9, transform: 'translateY(-1px)', shadow: 'lg' }} _active={{ transform: 'translateY(0)' }} display="flex" alignItems="center" justifyContent="center" gap="2">
                  <Download size={18} />
                  Descargar Excel
                </Box>
                <Box as="button" flex="1" py="3.5" borderRadius="xl" border="1px solid" borderColor="orange.500/40" bg="orange.500/10" color="orange.400" fontSize="sm" fontWeight="700" cursor="pointer" transition="all 0.2s" _hover={{ bg: 'orange.500/20' }} display="flex" alignItems="center" justifyContent="center" gap="2">
                  <FileText size={18} />
                  Descargar PDF
                </Box>
                <Box as="button" flex="1" py="3.5" borderRadius="xl" border="1px solid" borderColor="yellow.500/40" bg="yellow.500/10" color="yellow.500" fontSize="sm" fontWeight="700" cursor="pointer" transition="all 0.2s" _hover={{ bg: 'yellow.500/20' }} display="flex" alignItems="center" justifyContent="center" gap="2">
                  <Download size={18} />
                  Descargar CSV
                </Box>
              </Flex>
            </GlassPanel>
          </VStack>
        )}

        {/* ── ENVÍO MASIVO TAB ──────────────────────────────────── */}
        {activeTab === 'send' && (
          <VStack gap="5" align="stretch">
            {/* Header card */}
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="4">
                <Flex w="12" h="12" borderRadius="xl" bgGradient="to-r" gradientFrom="blue.500" gradientTo="cyan.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <Send size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Envío Masivo de Evaluaciones
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Envía las encuestas de liderazgo 360 a todos los participantes del programa
                  </Text>
                </Box>
              </Flex>

              {/* Stats */}
              <Flex gap="4" flexWrap="wrap" mb="5">
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="140px">
                  <Text fontSize="xs" color="fg.muted">Participantes</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="heading.primary">45</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="140px">
                  <Text fontSize="xs" color="fg.muted">Evaluaciones por persona</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="blue.500">4</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="140px">
                  <Text fontSize="xs" color="fg.muted">Total a enviar</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="cyan.500">180</Text>
                </Box>
                <Box px="4" py="3" borderRadius="lg" bg="bg.muted/50" border="1px solid" borderColor="border.subtle" flex="1" minW="140px">
                  <Text fontSize="xs" color="fg.muted">Tipo</Text>
                  <Text fontSize="xl" fontWeight="800" fontFamily="heading" color="green.400">Auto + Jef + 2 Pares</Text>
                </Box>
              </Flex>

              {/* Configuration */}
              <GlassPanel p="4" mb="5">
                <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Configuración del envío</Text>
                <VStack gap="3" align="stretch">
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <Mail size={16} color="var(--chakra-colors-cyan-400)" />
                      <Text fontSize="sm" color="fg.default">Canal de envío</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="yellow.500">Email</Text>
                  </Flex>
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <Clock size={16} color="var(--chakra-colors-purple-400)" />
                      <Text fontSize="sm" color="fg.default">Recordatorio automático</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="blue.500">Cada 3 días</Text>
                  </Flex>
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <AlertCircle size={16} color="var(--chakra-colors-orange-400)" />
                      <Text fontSize="sm" color="fg.default">Fecha límite</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="orange.400">21 Mar 2026</Text>
                  </Flex>
                </VStack>
              </GlassPanel>

              {/* Send button */}
              {sendingState === 'idle' && (
                <Box
                  as="button"
                  onClick={handleBulkSend}
                  w="100%"
                  py="3.5"
                  borderRadius="xl"
                  bgGradient="to-r"
                  gradientFrom="yellow.500"
                  gradientTo="cyan.500"
                  color="white"
                  fontSize="sm"
                  fontWeight="700"
                  cursor="pointer"
                  transition="all 0.2s"
                  _hover={{ opacity: 0.9, transform: 'translateY(-1px)', shadow: 'lg' }}
                  _active={{ transform: 'translateY(0)' }}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap="2"
                >
                  <Send size={18} />
                  Enviar 180 evaluaciones a 45 participantes
                </Box>
              )}

              {/* Progress */}
              {sendingState === 'sending' && (
                <Box>
                  <Flex alignItems="center" gap="3" mb="3">
                    <Loader2 size={18} color="var(--chakra-colors-cyan-400)" style={{ animation: 'spin 1s linear infinite' }} />
                    <Text fontSize="sm" fontWeight="600" color="yellow.500">
                      Enviando evaluaciones... {sendProgress}%
                    </Text>
                  </Flex>
                  <Box w="100%" h="3" bg="bg.muted" borderRadius="full" overflow="hidden" mb="2">
                    <Box h="100%" borderRadius="full" bgGradient="to-r" gradientFrom="blue.500" gradientTo="cyan.500" width={`${sendProgress}%`} transition="width 0.15s ease-out" />
                  </Box>
                  <Text fontSize="xs" color="fg.muted">
                    Enviando a: {sentUsers[sentUsers.length - 1] || '...'}
                  </Text>
                </Box>
              )}

              {/* Done */}
              {sendingState === 'done' && (
                <Box p="4" borderRadius="xl" bg="green.500/10" border="1px solid" borderColor="green.500/30">
                  <Flex alignItems="center" gap="3" mb="2">
                    <CheckCircle2 size={20} color="var(--chakra-colors-green-400)" />
                    <Text fontSize="sm" fontWeight="700" color="green.400">
                      ¡Envío completado exitosamente!
                    </Text>
                  </Flex>
                  <Text fontSize="xs" color="fg.muted" mb="3">
                    Se enviaron 180 evaluaciones a 45 participantes. Cada persona recibirá un correo con el enlace a sus evaluaciones pendientes.
                  </Text>
                  <Flex gap="2">
                    <Box as="button" onClick={() => setSendingState('idle')} px="4" py="2" borderRadius="lg" border="1px solid" borderColor="border.subtle" bg="bg.surface" color="fg.default" fontSize="xs" fontWeight="500" cursor="pointer" _hover={{ borderColor: 'yellow.500', color: 'yellow.500' }} transition="all 0.2s">
                      Enviar de nuevo
                    </Box>
                    <Box as="button" onClick={() => setActiveTab('users')} px="4" py="2" borderRadius="lg" bg="yellow.500/15" color="yellow.500" fontSize="xs" fontWeight="600" cursor="pointer" _hover={{ bg: 'yellow.500/25' }} transition="all 0.2s">
                      Ver usuarios
                    </Box>
                  </Flex>
                </Box>
              )}
            </GlassPanel>

            {/* Preview: email template */}
            <GlassPanel p="6">
              <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="4">Vista previa del correo</Text>
              <Box p="5" borderRadius="lg" bg="white" color="gray.800" fontSize="sm" lineHeight="tall">
                <Flex alignItems="center" gap="3" mb="4" pb="3" borderBottom="1px solid" borderColor="gray.200">
                  <Box w="8" h="8" borderRadius="lg" bg="yellow.500" display="flex" alignItems="center" justifyContent="center">
                    <Text fontSize="xs" fontWeight="800" color="white">U</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="700" color="gray.900" fontSize="sm">Chilquinta Energía</Text>
                    <Text fontSize="xs" color="gray.500">noreply@umine.com</Text>
                  </Box>
                </Flex>
                <Text fontWeight="700" color="gray.900" mb="2">
                  Evaluación de Competencias Comerciales - Chilquinta Energía
                </Text>
                <Text color="gray.600" mb="3">
                  Estimado/a <strong style={{ color: '#0f172a' }}>[Nombre del Participante]</strong>,
                </Text>
                <Text color="gray.600" mb="3">
                  Ha sido seleccionado/a para participar en el proceso de evaluación de competencias comerciales de Chilquinta Energía. Se le han asignado las siguientes evaluaciones:
                </Text>
                <Box p="3" bg="gray.50" borderRadius="md" mb="3">
                  <Text fontSize="xs" color="gray.500" mb="1">Sus evaluaciones pendientes:</Text>
                  <Text fontSize="sm" color="gray.800">• Autoevaluación</Text>
                  <Text fontSize="sm" color="gray.800">• Evaluación de jefatura: [Nombre Jefe]</Text>
                  <Text fontSize="sm" color="gray.800">• Evaluación de par: [Nombre Par 1]</Text>
                  <Text fontSize="sm" color="gray.800">• Evaluación de par: [Nombre Par 2]</Text>
                </Box>
                <Text color="gray.600" mb="3">
                  Ingrese a la plataforma con sus credenciales para completar las evaluaciones antes del <strong style={{ color: '#0f172a' }}>21 de marzo de 2026</strong>.
                </Text>
                <Box display="inline-block" px="4" py="2" bg="#00B4D8" color="white" borderRadius="md" fontSize="sm" fontWeight="600">
                  Acceder a la Plataforma →
                </Box>
                <Text fontSize="xs" color="gray.400" mt="4">
                  Este es un correo automático. Si tiene consultas, contacte a su coordinador de programa.
                </Text>
              </Box>
            </GlassPanel>
          </VStack>
        )}

        {/* ── INFORME PDF TAB ──────────────────────────────────── */}
        {activeTab === 'report' && (
          <VStack gap="5" align="stretch">
            {/* Header */}
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="5">
                <Flex w="12" h="12" borderRadius="xl" bgGradient="to-r" gradientFrom="blue.600" gradientTo="blue.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <FileText size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Informe PDF Parametrizado
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Genera informes individuales o consolidados para el consultor experto del programa
                  </Text>
                </Box>
              </Flex>

              {/* Report type selector */}
              <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Tipo de informe</Text>
              <Flex gap="3" mb="5" flexWrap="wrap">
                {[
                  { label: 'Individual por Evaluado', icon: UserIcon, desc: 'Un PDF por cada participante con su perfil completo', color: 'cyan' },
                  { label: 'Consolidado del Programa', icon: BarChart3, desc: 'Resumen general de los 45 participantes', color: 'purple' },
                  { label: 'Análisis de Brechas', icon: Target, desc: 'Comparativa auto vs equipo por competencia', color: 'orange' },
                ].map((rt, i) => {
                  const RtIcon = rt.icon
                  return (
                    <Box
                      key={i}
                      flex="1"
                      minW="200px"
                      p="4"
                      borderRadius="xl"
                      border="2px solid"
                      borderColor={i === 0 ? `${rt.color}.500/40` : 'border.subtle'}
                      bg={i === 0 ? `${rt.color}.500/8` : 'transparent'}
                      cursor="pointer"
                      transition="all 0.2s"
                      _hover={{ borderColor: `${rt.color}.500/40`, bg: `${rt.color}.500/5` }}
                    >
                      <Flex alignItems="center" gap="2" mb="2">
                        <RtIcon size={18} color={`var(--chakra-colors-${rt.color}-400)`} />
                        <Text fontSize="sm" fontWeight="600" color="fg.default">{rt.label}</Text>
                      </Flex>
                      <Text fontSize="xs" color="fg.muted">{rt.desc}</Text>
                    </Box>
                  )
                })}
              </Flex>

              {/* Parameters */}
              <GlassPanel p="4" mb="5">
                <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="3">Parámetros del informe</Text>
                <VStack gap="3" align="stretch">
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <UserIcon size={16} color="var(--chakra-colors-cyan-400)" />
                      <Text fontSize="sm" color="fg.default">Evaluado seleccionado</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="yellow.500">Carolina Méndez</Text>
                  </Flex>
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <BarChart3 size={16} color="var(--chakra-colors-purple-400)" />
                      <Text fontSize="sm" color="fg.default">Competencias incluidas</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="blue.500">Todas (5)</Text>
                  </Flex>
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <Target size={16} color="var(--chakra-colors-green-400)" />
                      <Text fontSize="sm" color="fg.default">Incluir análisis de brechas</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="green.400">Sí</Text>
                  </Flex>
                  <Flex alignItems="center" justifyContent="space-between" p="3" borderRadius="lg" bg="bg.muted/30">
                    <Flex alignItems="center" gap="2">
                      <TrendingUp size={16} color="var(--chakra-colors-orange-400)" />
                      <Text fontSize="sm" color="fg.default">Incluir recomendaciones</Text>
                    </Flex>
                    <Text fontSize="sm" fontWeight="600" color="orange.400">Sí (generadas por consultor)</Text>
                  </Flex>
                </VStack>
              </GlassPanel>

              {/* Generate button */}
              <Box
                as="button"
                w="100%"
                py="3.5"
                borderRadius="xl"
                bgGradient="to-r"
                gradientFrom="orange.500"
                gradientTo="cyan.500"
                color="white"
                fontSize="sm"
                fontWeight="700"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ opacity: 0.9, transform: 'translateY(-1px)', shadow: 'lg' }}
                _active={{ transform: 'translateY(0)' }}
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap="2"
              >
                <Printer size={18} />
                Generar Informe PDF
              </Box>
            </GlassPanel>

            {/* PDF Preview mockup */}
            <GlassPanel p="6">
              <Text fontSize="sm" fontWeight="600" color="heading.primary" mb="4">Vista previa del informe</Text>
              <Box borderRadius="lg" overflow="hidden" border="1px solid" borderColor="border.subtle">
                {/* PDF mockup page */}
                <Box bg="white" color="gray.800" p="8" fontSize="sm" lineHeight="tall">
                  {/* Header bar */}
                  <Flex alignItems="center" justifyContent="space-between" pb="4" mb="4" borderBottom="3px solid" borderColor="#00B4D8">
                    <Box>
                      <Text fontSize="xs" color="gray.400" textTransform="uppercase" letterSpacing="wider" fontWeight="600">Informe de Evaluación 360°</Text>
                      <Text fontSize="lg" fontWeight="800" color="gray.900">Carolina Méndez</Text>
                      <Text fontSize="xs" color="gray.500">Gerente de Operaciones &middot; Departamento de Operaciones</Text>
                    </Box>
                    <Box textAlign="right">
                      <Box w="10" h="10" borderRadius="lg" bg="#00B4D8" display="inline-flex" alignItems="center" justifyContent="center" mb="1">
                        <Text fontSize="xs" fontWeight="800" color="white">CE</Text>
                      </Box>
                      <Text display="block" fontSize="2xs" color="gray.400">Marzo 2026</Text>
                    </Box>
                  </Flex>

                  {/* Executive summary */}
                  <Box mb="5">
                    <Text fontSize="sm" fontWeight="700" color="gray.900" mb="2">1. Resumen Ejecutivo</Text>
                    <Box p="3" bg="gray.50" borderRadius="md" borderLeft="3px solid" borderColor="#00B4D8">
                      <Text fontSize="xs" color="gray.600">
                        Carolina presenta un perfil de liderazgo sólido con un <strong style={{ color: '#0f172a' }}>promedio general de 4.1/5.0</strong> en la evaluación de equipo.
                        Su mayor fortaleza se encuentra en <strong style={{ color: '#00B4D8' }}>Comunicación de Impacto (4.5)</strong> y presenta
                        oportunidad de desarrollo en <strong style={{ color: '#f97316' }}>Inteligencia Emocional (3.5)</strong>.
                        La brecha promedio entre autoevaluación y equipo es de <strong>+0.3 puntos</strong>.
                      </Text>
                    </Box>
                  </Box>

                  {/* Scores table */}
                  <Box mb="5">
                    <Text fontSize="sm" fontWeight="700" color="gray.900" mb="2">2. Resultados por Competencia</Text>
                    <Box borderRadius="md" overflow="hidden" border="1px solid" borderColor="gray.200">
                      <Flex bg="gray.100" px="3" py="2">
                        <Text flex="2" fontSize="xs" fontWeight="700" color="gray.600">Competencia</Text>
                        <Text flex="1" fontSize="xs" fontWeight="700" color="gray.600" textAlign="center">Auto</Text>
                        <Text flex="1" fontSize="xs" fontWeight="700" color="gray.600" textAlign="center">Jefatura</Text>
                        <Text flex="1" fontSize="xs" fontWeight="700" color="gray.600" textAlign="center">Pares</Text>
                        <Text flex="1" fontSize="xs" fontWeight="700" color="gray.600" textAlign="center">Brecha</Text>
                      </Flex>
                      {[
                        { name: 'Visión Estratégica', auto: 4.2, boss: 3.8, peers: 3.7, gap: '+0.4' },
                        { name: 'Inteligencia Emocional', auto: 3.5, boss: 4.0, peers: 4.2, gap: '-0.6' },
                        { name: 'Mentoring y Desarrollo', auto: 4.0, boss: 3.5, peers: 3.7, gap: '+0.4' },
                        { name: 'Ejecución y Agilidad', auto: 3.8, boss: 4.2, peers: 3.8, gap: '-0.2' },
                        { name: 'Comunicación de Impacto', auto: 4.5, boss: 4.0, peers: 3.8, gap: '+0.6' },
                      ].map((row, i) => (
                        <Flex key={i} px="3" py="2" bg={i % 2 === 0 ? 'white' : 'gray.50'} borderTop="1px solid" borderColor="gray.200">
                          <Text flex="2" fontSize="xs" color="gray.800" fontWeight="500">{row.name}</Text>
                          <Text flex="1" fontSize="xs" textAlign="center" fontWeight="600" color="gray.700">{row.auto}</Text>
                          <Text flex="1" fontSize="xs" textAlign="center" fontWeight="600" color="gray.700">{row.boss}</Text>
                          <Text flex="1" fontSize="xs" textAlign="center" fontWeight="600" color="gray.700">{row.peers}</Text>
                          <Text flex="1" fontSize="xs" textAlign="center" fontWeight="700" color={row.gap.startsWith('-') ? '#f97316' : '#00B4D8'}>{row.gap}</Text>
                        </Flex>
                      ))}
                    </Box>
                  </Box>

                  {/* Radar placeholder */}
                  <Box mb="5">
                    <Text fontSize="sm" fontWeight="700" color="gray.900" mb="2">3. Gráfico Radar - Perfil de Liderazgo</Text>
                    <Flex h="140px" alignItems="center" justifyContent="center" borderRadius="md" border="2px dashed" borderColor="gray.200" bg="gray.50">
                      <VStack gap="1">
                        <BarChart3 size={28} color="#00B4D8" />
                        <Text fontSize="xs" color="gray.400">Gráfico radar comparativo (Auto vs Equipo)</Text>
                      </VStack>
                    </Flex>
                  </Box>

                  {/* Gap analysis */}
                  <Box mb="5">
                    <Text fontSize="sm" fontWeight="700" color="gray.900" mb="2">4. Análisis de Brechas</Text>
                    <VStack gap="2" align="stretch">
                      {[
                        { name: 'Comunicación de Impacto', gap: 0.6, type: 'sobreestimación' },
                        { name: 'Visión Estratégica', gap: 0.4, type: 'sobreestimación' },
                        { name: 'Mentoring y Desarrollo', gap: 0.4, type: 'sobreestimación' },
                        { name: 'Ejecución y Agilidad', gap: -0.2, type: 'subestimación' },
                        { name: 'Inteligencia Emocional', gap: -0.6, type: 'subestimación' },
                      ].map((item, i) => (
                        <Flex key={i} alignItems="center" gap="3">
                          <Text fontSize="xs" color="gray.700" fontWeight="500" w="180px" flexShrink={0}>{item.name}</Text>
                          <Flex flex="1" alignItems="center" gap="2">
                            <Box flex="1" h="8px" bg="gray.100" borderRadius="full" overflow="hidden" position="relative">
                              <Box
                                position="absolute"
                                left={item.gap >= 0 ? '50%' : undefined}
                                right={item.gap < 0 ? '50%' : undefined}
                                h="100%"
                                borderRadius="full"
                                bg={item.gap >= 0 ? '#00B4D8' : '#f97316'}
                                w={`${Math.abs(item.gap) * 50}%`}
                              />
                              <Box position="absolute" left="50%" top="0" bottom="0" w="2px" bg="gray.300" transform="translateX(-50%)" />
                            </Box>
                            <Text fontSize="2xs" fontWeight="700" color={item.gap >= 0 ? '#00B4D8' : '#f97316'} w="40px" textAlign="right">
                              {item.gap > 0 ? '+' : ''}{item.gap.toFixed(1)}
                            </Text>
                          </Flex>
                        </Flex>
                      ))}
                    </VStack>
                    <Flex mt="2" gap="4" justifyContent="center">
                      <Flex alignItems="center" gap="1">
                        <Box w="8px" h="8px" borderRadius="full" bg="#00B4D8" />
                        <Text fontSize="2xs" color="gray.400">Sobreestimación (auto {'>'} equipo)</Text>
                      </Flex>
                      <Flex alignItems="center" gap="1">
                        <Box w="8px" h="8px" borderRadius="full" bg="#f97316" />
                        <Text fontSize="2xs" color="gray.400">Subestimación (auto {'<'} equipo)</Text>
                      </Flex>
                    </Flex>
                  </Box>

                  {/* Recommendations */}
                  <Box mb="4">
                    <Text fontSize="sm" fontWeight="700" color="gray.900" mb="2">5. Recomendaciones del Consultor</Text>
                    <Box p="3" bg="gray.50" borderRadius="md" borderLeft="3px solid" borderColor="#0054A6">
                      <VStack gap="2" align="stretch">
                        <Text fontSize="xs" color="gray.600">
                          <strong style={{ color: '#0054A6' }}>Fortaleza clave:</strong> Carolina es reconocida por su capacidad de sintetizar y comunicar mensajes complejos.
                          Se recomienda que asuma un rol de mentora en presentaciones de alta visibilidad.
                        </Text>
                        <Text fontSize="xs" color="gray.600">
                          <strong style={{ color: '#f97316' }}>Área de desarrollo:</strong> La brecha en Inteligencia Emocional sugiere trabajar en regulación emocional bajo presión.
                          Se sugiere coaching ejecutivo enfocado en mindfulness y gestión de conflictos.
                        </Text>
                        <Text fontSize="xs" color="gray.600">
                          <strong style={{ color: '#00B4D8' }}>Plan de acción sugerido:</strong> (1) Sesión de feedback con equipo directo, (2) Programa de coaching ejecutivo (8 sesiones),
                          (3) Re-evaluación en 6 meses para medir progreso.
                        </Text>
                      </VStack>
                    </Box>
                  </Box>

                  {/* Footer */}
                  <Flex pt="3" borderTop="1px solid" borderColor="gray.200" justifyContent="space-between" alignItems="center">
                    <Text fontSize="2xs" color="gray.400">
                      Chilquinta Energía — Evaluación Comercial — Confidencial
                    </Text>
                    <Text fontSize="2xs" color="gray.400">
                      Página 1 de 3
                    </Text>
                  </Flex>
                </Box>
              </Box>
            </GlassPanel>
          </VStack>
        )}

        {/* ── CREAR ENCUESTA TAB ──────────────────────────────────── */}
        {activeTab === 'create' && (
          <VStack gap="5" align="stretch">
            {/* Header */}
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="5">
                <Flex w="12" h="12" borderRadius="xl" bgGradient="to-r" gradientFrom="green.500" gradientTo="emerald.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <FilePlus2 size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Crear Nueva Encuesta de Evaluación
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Diseña una evaluación 360° personalizada con las competencias y preguntas que necesites
                  </Text>
                </Box>
              </Flex>

              {/* Step 1: Basic info */}
              <Box mb="6">
                <Flex alignItems="center" gap="2" mb="3">
                  <Flex w="6" h="6" borderRadius="full" bg="green.500" alignItems="center" justifyContent="center" flexShrink={0}>
                    <Text fontSize="xs" fontWeight="800" color="white">1</Text>
                  </Flex>
                  <Text fontSize="sm" fontWeight="700" color="heading.primary">Información General</Text>
                </Flex>
                <VStack gap="3" align="stretch" pl="8">
                  <Box>
                    <Text fontSize="xs" fontWeight="600" color="fg.muted" mb="1">Nombre de la evaluación</Text>
                    <Flex alignItems="center" px="4" h="10" bg="bg.muted" borderRadius="lg" border="1px solid" borderColor="border.subtle">
                      <Text fontSize="sm" color="blue.500" fontWeight="500">Evaluación de Competencias Comerciales — Q1 2026</Text>
                    </Flex>
                  </Box>
                  <Flex gap="3">
                    <Box flex="1">
                      <Text fontSize="xs" fontWeight="600" color="fg.muted" mb="1">Fecha inicio</Text>
                      <Flex alignItems="center" px="4" h="10" bg="bg.muted" borderRadius="lg" border="1px solid" borderColor="border.subtle">
                        <Text fontSize="sm" color="fg.default">01/03/2026</Text>
                      </Flex>
                    </Box>
                    <Box flex="1">
                      <Text fontSize="xs" fontWeight="600" color="fg.muted" mb="1">Fecha límite</Text>
                      <Flex alignItems="center" px="4" h="10" bg="bg.muted" borderRadius="lg" border="1px solid" borderColor="border.subtle">
                        <Text fontSize="sm" color="orange.400" fontWeight="500">21/03/2026</Text>
                      </Flex>
                    </Box>
                    <Box flex="1">
                      <Text fontSize="xs" fontWeight="600" color="fg.muted" mb="1">Escala</Text>
                      <Flex alignItems="center" px="4" h="10" bg="bg.muted" borderRadius="lg" border="1px solid" borderColor="border.subtle">
                        <Text fontSize="sm" color="fg.default">Likert 1-5</Text>
                      </Flex>
                    </Box>
                  </Flex>
                </VStack>
              </Box>

              {/* Step 2: Competencies */}
              <Box mb="6">
                <Flex alignItems="center" gap="2" mb="3">
                  <Flex w="6" h="6" borderRadius="full" bg="green.500" alignItems="center" justifyContent="center" flexShrink={0}>
                    <Text fontSize="xs" fontWeight="800" color="white">2</Text>
                  </Flex>
                  <Text fontSize="sm" fontWeight="700" color="heading.primary">Competencias a Evaluar</Text>
                </Flex>
                <VStack gap="2" align="stretch" pl="8">
                  {[
                    { name: 'Visión Estratégica', questions: 3, color: 'cyan' },
                    { name: 'Inteligencia Emocional', questions: 3, color: 'purple' },
                    { name: 'Mentoring y Desarrollo', questions: 3, color: 'green' },
                    { name: 'Ejecución y Agilidad', questions: 3, color: 'orange' },
                    { name: 'Comunicación de Impacto', questions: 3, color: 'pink' },
                  ].map((comp, i) => (
                    <Flex
                      key={i}
                      alignItems="center"
                      gap="3"
                      p="3"
                      borderRadius="lg"
                      bg="bg.muted/30"
                      border="1px solid"
                      borderColor="border.subtle"
                      transition="all 0.15s"
                      _hover={{ bg: 'bg.muted/60' }}
                    >
                      <GripVertical size={14} color="var(--chakra-colors-fg-muted)" />
                      <Box w="3" h="3" borderRadius="full" bg={`${comp.color}.400`} flexShrink={0} />
                      <Text fontSize="sm" fontWeight="600" color="fg.default" flex="1">{comp.name}</Text>
                      <Box px="2" py="0.5" borderRadius="full" bg={`${comp.color}.500/15`}>
                        <Text fontSize="2xs" fontWeight="600" color={`${comp.color}.400`}>{comp.questions} preguntas</Text>
                      </Box>
                      <Box as="button" p="1" borderRadius="md" color="fg.muted" cursor="pointer" _hover={{ color: 'yellow.500' }}>
                        <Edit3 size={14} />
                      </Box>
                    </Flex>
                  ))}
                  <Flex
                    alignItems="center"
                    justifyContent="center"
                    gap="2"
                    p="3"
                    borderRadius="lg"
                    border="2px dashed"
                    borderColor="green.500/30"
                    bg="green.500/5"
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{ borderColor: 'green.400', bg: 'green.500/10' }}
                  >
                    <Plus size={16} color="var(--chakra-colors-green-400)" />
                    <Text fontSize="sm" fontWeight="600" color="green.400">Agregar competencia</Text>
                  </Flex>
                </VStack>
              </Box>

              {/* Step 3: Questions preview */}
              <Box mb="6">
                <Flex alignItems="center" gap="2" mb="3">
                  <Flex w="6" h="6" borderRadius="full" bg="green.500" alignItems="center" justifyContent="center" flexShrink={0}>
                    <Text fontSize="xs" fontWeight="800" color="white">3</Text>
                  </Flex>
                  <Text fontSize="sm" fontWeight="700" color="heading.primary">Preguntas de la Encuesta</Text>
                  <Box px="2" py="0.5" borderRadius="full" bg="yellow.500/15" ml="auto">
                    <Text fontSize="2xs" fontWeight="600" color="yellow.500">15 preguntas totales</Text>
                  </Box>
                </Flex>
                <GlassPanel p="4" ml="8">
                  <Text fontSize="xs" fontWeight="600" color="yellow.500" mb="2">Visión Estratégica</Text>
                  <VStack gap="2" align="stretch">
                    {[
                      'Traduce la estrategia organizacional en objetivos accionables para su equipo.',
                      'Anticipa tendencias del mercado, identificando oportunidades y riesgos.',
                      'Comunica el "porqué" de las decisiones estratégicas.',
                    ].map((q, i) => (
                      <Flex key={i} alignItems="flex-start" gap="2" p="2.5" borderRadius="md" bg="bg.muted/30">
                        <Text fontSize="xs" fontWeight="600" color="fg.muted" flexShrink={0} mt="0.5">{i + 1}.</Text>
                        <Text fontSize="xs" color="fg.default" flex="1">{q}</Text>
                        <Flex gap="0.5" flexShrink={0}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={10} color="var(--chakra-colors-fg-muted)" />
                          ))}
                        </Flex>
                      </Flex>
                    ))}
                  </VStack>
                  <Text fontSize="xs" color="fg.muted" mt="2" textAlign="center">
                    + 12 preguntas más en otras 4 competencias...
                  </Text>
                </GlassPanel>
              </Box>

              {/* Step 4: Evaluation types */}
              <Box mb="6">
                <Flex alignItems="center" gap="2" mb="3">
                  <Flex w="6" h="6" borderRadius="full" bg="green.500" alignItems="center" justifyContent="center" flexShrink={0}>
                    <Text fontSize="xs" fontWeight="800" color="white">4</Text>
                  </Flex>
                  <Text fontSize="sm" fontWeight="700" color="heading.primary">Tipos de Evaluación</Text>
                </Flex>
                <Flex gap="3" pl="8" flexWrap="wrap">
                  {[
                    { label: 'Autoevaluación', desc: 'Cada persona se evalúa a sí misma', color: 'cyan', count: '1x' },
                    { label: 'Jefatura', desc: 'El jefe directo evalúa al participante', color: 'purple', count: '1x' },
                    { label: 'Pares', desc: 'Colegas del mismo nivel evalúan', color: 'green', count: '2x' },
                  ].map((et, i) => (
                    <Box
                      key={i}
                      flex="1"
                      minW="160px"
                      p="4"
                      borderRadius="xl"
                      border="1px solid"
                      borderColor={`${et.color}.500/30`}
                      bg={`${et.color}.500/5`}
                      textAlign="center"
                    >
                      <Text fontSize="2xl" fontWeight="800" color={`${et.color}.400`} mb="1">{et.count}</Text>
                      <Text fontSize="sm" fontWeight="600" color="fg.default">{et.label}</Text>
                      <Text fontSize="xs" color="fg.muted" mt="1">{et.desc}</Text>
                    </Box>
                  ))}
                </Flex>
              </Box>

              {/* Summary & create button */}
              <Box p="4" borderRadius="xl" bg="green.500/8" border="1px solid" borderColor="green.500/25" mb="5">
                <Flex gap="4" flexWrap="wrap">
                  <Box flex="1" minW="100px" textAlign="center">
                    <Text fontSize="lg" fontWeight="800" color="green.400">45</Text>
                    <Text fontSize="2xs" color="fg.muted">Participantes</Text>
                  </Box>
                  <Box flex="1" minW="100px" textAlign="center">
                    <Text fontSize="lg" fontWeight="800" color="cyan.500">5</Text>
                    <Text fontSize="2xs" color="fg.muted">Competencias</Text>
                  </Box>
                  <Box flex="1" minW="100px" textAlign="center">
                    <Text fontSize="lg" fontWeight="800" color="blue.500">15</Text>
                    <Text fontSize="2xs" color="fg.muted">Preguntas</Text>
                  </Box>
                  <Box flex="1" minW="100px" textAlign="center">
                    <Text fontSize="lg" fontWeight="800" color="orange.400">180</Text>
                    <Text fontSize="2xs" color="fg.muted">Evaluaciones totales</Text>
                  </Box>
                </Flex>
              </Box>

              <Box
                as="button"
                w="100%"
                py="3.5"
                borderRadius="xl"
                bgGradient="to-r"
                gradientFrom="green.500"
                gradientTo="emerald.500"
                color="white"
                fontSize="sm"
                fontWeight="700"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ opacity: 0.9, transform: 'translateY(-1px)', shadow: 'lg' }}
                _active={{ transform: 'translateY(0)' }}
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap="2"
              >
                <FilePlus2 size={18} />
                Crear Encuesta y Asignar Evaluaciones
              </Box>
            </GlassPanel>
          </VStack>
        )}

        {activeTab === 'upload' && (
          <VStack gap="5" align="stretch">
            <GlassPanel p="6">
              <Flex alignItems="center" gap="4" mb="5">
                <Flex w="12" h="12" borderRadius="xl" bg="blue.500" alignItems="center" justifyContent="center" flexShrink={0}>
                  <Upload size={24} color="white" />
                </Flex>
                <Box flex="1">
                  <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary">
                    Cargar Datos de Evaluación
                  </Text>
                  <Text fontSize="sm" color="fg.muted">
                    Sube el Excel de competencias por canal para poblar las evaluaciones
                  </Text>
                </Box>
              </Flex>

              {/* Upload area */}
              <Box
                p="8"
                borderRadius="xl"
                border="2px dashed"
                borderColor="yellow.500/40"
                bg="yellow.500/5"
                textAlign="center"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ borderColor: 'yellow.500', bg: 'yellow.500/10' }}
                onClick={() => fileInputRef.current?.click()}
                mb="5"
              >
                <Upload size={40} color="var(--chakra-colors-yellow-600)" style={{ margin: '0 auto 12px' }} />
                <Text fontSize="md" fontWeight="600" color="heading.primary" mb="1">
                  Arrastra tu archivo o haz click para seleccionar
                </Text>
                <Text fontSize="sm" color="fg.muted" mb="3">
                  Soporta .xlsx .xls .csv — Máx. 10MB
                </Text>
                <Flex justifyContent="center">
                  <Box
                    px="4"
                    py="2"
                    borderRadius="lg"
                    bg="blue.500"
                    color="white"
                    fontSize="sm"
                    fontWeight="600"
                  >
                    Seleccionar Archivo
                  </Box>
                </Flex>
                <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.csv" style={{ display: 'none' }} />
              </Box>

              {/* Expected format */}
              <Text fontSize="sm" fontWeight="700" color="heading.primary" mb="3">Formato esperado del Excel</Text>
              <Box overflowX="auto" borderRadius="lg" border="1px solid" borderColor="border.subtle">
                <Box as="table" w="100%" minW="600px">
                  <Box as="thead">
                    <Box as="tr" bg="bg.muted">
                      {['Canal', 'Competencia', 'Habilidad', 'Comportamiento', 'Eval (1-5)'].map(h => (
                        <Box as="th" key={h} px="3" py="2" textAlign="left" fontSize="xs" fontWeight="700" color="fg.muted">{h}</Box>
                      ))}
                    </Box>
                  </Box>
                  <Box as="tbody">
                    {[
                      ['Retail', 'Prospecting', 'ID Oportunidades', 'Identifica clientes frecuentes con potencial', '4'],
                      ['TSL', 'Discovery', 'Técnicas Preguntas', 'Utiliza preguntas de calificación en 90s', '3'],
                      ['FSE', 'Value Positioning', 'Diferenciación', 'Articula ventajas sin denigrar competencia', '5'],
                    ].map((row, i) => (
                      <Box as="tr" key={i} borderTop="1px solid" borderColor="border.subtle">
                        {row.map((cell, j) => (
                          <Box as="td" key={j} px="3" py="2" fontSize="xs" color="fg.default">{cell}</Box>
                        ))}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>

              <Flex gap="3" mt="5">
                <Box
                  as="button"
                  px="4"
                  py="2"
                  borderRadius="lg"
                  border="1px solid"
                  borderColor="yellow.500/30"
                  bg="yellow.500/8"
                  fontSize="sm"
                  fontWeight="600"
                  color="yellow.700"
                  cursor="pointer"
                  _hover={{ bg: 'yellow.500/15' }}
                >
                  Descargar plantilla Excel
                </Box>
                <Box
                  as="button"
                  px="4"
                  py="2"
                  borderRadius="lg"
                  border="1px solid"
                  borderColor="border.subtle"
                  fontSize="sm"
                  fontWeight="600"
                  color="fg.muted"
                  cursor="pointer"
                  _hover={{ bg: 'bg.muted' }}
                >
                  Descargar plantilla CSV
                </Box>
              </Flex>
            </GlassPanel>
          </VStack>
        )}
      </Box>
    </Shell>
  )
}
