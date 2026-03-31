'use client'

import { useState } from 'react'
import { Box, Flex, Text, SimpleGrid, VStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import {
  Mail,
  Briefcase,
  Building2,
  Star,
  Sparkles,
  RotateCw,
  Zap,
} from 'lucide-react'
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer,
} from 'recharts'
import { Shell } from '@/components/layouts/Shell'
import { Header } from '@/components/layouts/Header'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { useProfile, PROFILE_INFO } from '@/store/profile-store'

// Professional avatar styles — SVG-based energy sector avatars
const AVATAR_STYLES = [
  { name: 'Ejecutivo', bg: '#0054A6', accent: '#00B4D8', icon: 'briefcase', color: '#f5f8fc' },
  { name: 'Ingeniero', bg: '#0A1628', accent: '#FFD100', icon: 'zap', color: '#f5f8fc' },
  { name: 'Analista', bg: '#0e7490', accent: '#22d3ee', icon: 'chart', color: '#f5f8fc' },
  { name: 'Líder', bg: '#1a2744', accent: '#60a5fa', icon: 'crown', color: '#f5f8fc' },
  { name: 'Estratega', bg: '#155e75', accent: '#FFD100', icon: 'target', color: '#f5f8fc' },
  { name: 'Director', bg: '#001d3d', accent: '#00B4D8', icon: 'building', color: '#f5f8fc' },
]

function ProfessionalAvatar({ style, size = 120 }: { style: typeof AVATAR_STYLES[0]; size?: number }) {
  const s = size
  const cx = s / 2
  const cy = s / 2

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx={cx} cy={cy} r={cx} fill={style.bg} />
      {/* Accent ring */}
      <circle cx={cx} cy={cy} r={cx - 3} fill="none" stroke={style.accent} strokeWidth="2" opacity="0.6" />
      {/* Inner glow */}
      <circle cx={cx} cy={cy} r={cx * 0.65} fill="none" stroke={style.accent} strokeWidth="1" opacity="0.2" />

      {/* Face */}
      <circle cx={cx} cy={cy + 2} r={s * 0.25} fill="#E8D5B7" />

      {/* Eyes */}
      <circle cx={cx - s * 0.08} cy={cy - 2} r={s * 0.03} fill="#334155" />
      <circle cx={cx + s * 0.08} cy={cy - 2} r={s * 0.03} fill="#334155" />

      {/* Smile */}
      <path d={`M ${cx - s * 0.06} ${cy + s * 0.08} Q ${cx} ${cy + s * 0.13} ${cx + s * 0.06} ${cy + s * 0.08}`} fill="none" stroke="#64748b" strokeWidth="1.5" />

      {/* Hair */}
      <ellipse cx={cx} cy={cy - s * 0.12} rx={s * 0.28} ry={s * 0.15} fill="#334155" />

      {/* Professional collar */}
      <path d={`M ${cx - s * 0.2} ${cy + s * 0.28} Q ${cx} ${cy + s * 0.35} ${cx + s * 0.2} ${cy + s * 0.28}`} fill={style.accent} opacity="0.8" />

      {/* Lightning bolt badge */}
      <circle cx={cx + s * 0.28} cy={cy - s * 0.2} r={s * 0.1} fill={style.accent} opacity="0.9" />
      <text x={cx + s * 0.22} y={cy - s * 0.14} fontSize={s * 0.12} fill={style.bg} fontWeight="bold">{'\u26A1'}</text>
    </svg>
  )
}

export default function PerfilPage() {
  const { t } = useTranslation()
  const { isAdmin } = useProfile()
  const profileInfo = PROFILE_INFO[isAdmin ? 'admin' : 'user']
  const [selectedStyle, setSelectedStyle] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setSelectedStyle((prev) => (prev + 1) % AVATAR_STYLES.length)
      setIsGenerating(false)
    }, 800)
  }

  return (
    <Shell>
      <Header
        title={t('profile.title')}
        breadcrumbs={[t('nav.general'), t('nav.profile')]}
      />
      <Box p="6" maxW="1000px" mx="auto">
        <Flex gap="6" direction={{ base: 'column', md: 'row' }}>
          {/* Avatar Section */}
          <GlassPanel p="6" flex="1">
            <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="6" textAlign="center">
              Avatar Profesional
            </Text>
            <Flex direction="column" alignItems="center" gap="4">
              <Box
                borderRadius="full"
                overflow="hidden"
                border="4px solid"
                borderColor="cyan.400"
                shadow="0 0 30px rgba(0, 180, 216, 0.3)"
                transition="all 0.3s"
                transform={isGenerating ? 'scale(0.95) rotate(5deg)' : 'scale(1)'}
              >
                <ProfessionalAvatar style={AVATAR_STYLES[selectedStyle]} size={160} />
              </Box>
              <Text fontSize="md" fontWeight="700" color="heading.primary" fontFamily="heading">
                {AVATAR_STYLES[selectedStyle].name}
              </Text>

              <Flex
                as="button"
                alignItems="center"
                gap="2"
                px="6"
                py="3"
                borderRadius="full"
                bgGradient="to-r"
                gradientFrom="blue.500"
                gradientTo="cyan.500"
                color="white"
                fontSize="sm"
                fontWeight="700"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ opacity: 0.9, transform: 'translateY(-2px)', shadow: 'lg' }}
                onClick={handleGenerate}
              >
                {isGenerating ? <RotateCw size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {t('profile.generateAvatar')}
              </Flex>

              {/* Style picker */}
              <Flex gap="2" mt="2" flexWrap="wrap" justifyContent="center">
                {AVATAR_STYLES.map((style, i) => (
                  <Flex
                    key={i}
                    as="button"
                    w="10"
                    h="10"
                    borderRadius="full"
                    overflow="hidden"
                    border="2px solid"
                    borderColor={i === selectedStyle ? 'cyan.400' : 'border.subtle'}
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{ borderColor: 'cyan.400', transform: 'scale(1.1)' }}
                    onClick={() => setSelectedStyle(i)}
                  >
                    <ProfessionalAvatar style={style} size={40} />
                  </Flex>
                ))}
              </Flex>
            </Flex>
          </GlassPanel>

          {/* Profile Info */}
          <VStack flex="1" gap="4" alignItems="stretch">
            <GlassPanel p="6">
              <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="4">
                Información Personal
              </Text>
              <VStack gap="4" alignItems="stretch">
                <Flex alignItems="center" gap="3">
                  <Flex w="9" h="9" borderRadius="lg" bg="blue.500/15" alignItems="center" justifyContent="center">
                    <Briefcase size={18} color="var(--chakra-colors-blue-500)" />
                  </Flex>
                  <Box>
                    <Text fontSize="2xs" color="fg.muted" fontWeight="600" textTransform="uppercase">{t('profile.role')}</Text>
                    <Text fontSize="sm" fontWeight="600" color="fg.default">{profileInfo.role}</Text>
                  </Box>
                </Flex>

                <Flex alignItems="center" gap="3">
                  <Flex w="9" h="9" borderRadius="lg" bg="cyan.500/15" alignItems="center" justifyContent="center">
                    <Building2 size={18} color="var(--chakra-colors-cyan-600)" />
                  </Flex>
                  <Box>
                    <Text fontSize="2xs" color="fg.muted" fontWeight="600" textTransform="uppercase">{t('profile.channel')}</Text>
                    <Text fontSize="sm" fontWeight="600" color="fg.default">{profileInfo.channel}</Text>
                  </Box>
                </Flex>

                <Flex alignItems="center" gap="3">
                  <Flex w="9" h="9" borderRadius="lg" bg="green.500/15" alignItems="center" justifyContent="center">
                    <Mail size={18} color="var(--chakra-colors-green-400)" />
                  </Flex>
                  <Box>
                    <Text fontSize="2xs" color="fg.muted" fontWeight="600" textTransform="uppercase">{t('profile.email')}</Text>
                    <Text fontSize="sm" fontWeight="600" color="fg.default">{profileInfo.email}</Text>
                  </Box>
                </Flex>
              </VStack>
            </GlassPanel>

            <GlassPanel p="6">
              <Text fontSize="lg" fontWeight="700" fontFamily="heading" color="heading.primary" mb="4">
                {t('profile.maturityLevel')}
              </Text>
              <SimpleGrid columns={5} gap="2">
                {[1, 2, 3, 4, 5].map((level) => {
                  const labels = ['Inicial', 'En Desarrollo', 'Competente', 'Avanzado', 'Experto']
                  const isActive = level <= 3 // mock: current user is "Competente"
                  return (
                    <Flex
                      key={level}
                      direction="column"
                      alignItems="center"
                      gap="1"
                      p="2"
                      borderRadius="lg"
                      bg={isActive ? (level === 3 ? 'blue.500/20' : 'blue.500/10') : 'bg.muted'}
                      border="1px solid"
                      borderColor={level === 3 ? 'blue.500/50' : 'border.subtle'}
                    >
                      <Flex
                        w="8"
                        h="8"
                        borderRadius="full"
                        bg={isActive ? 'blue.500' : 'bg.muted'}
                        alignItems="center"
                        justifyContent="center"
                      >
                        {level === 3 ? (
                          <Star size={16} color="white" fill="white" />
                        ) : (
                          <Text fontSize="xs" fontWeight="700" color={isActive ? 'white' : 'fg.muted'}>
                            {level}
                          </Text>
                        )}
                      </Flex>
                      <Text fontSize="2xs" fontWeight="600" color={isActive ? 'blue.600' : 'fg.muted'} textAlign="center">
                        {labels[level - 1]}
                      </Text>
                    </Flex>
                  )
                })}
              </SimpleGrid>
            </GlassPanel>

            {/* Competency Radar Chart */}
            <GlassPanel p="6">
              <Text fontSize="md" fontWeight="700" fontFamily="heading" color="heading.primary" mb="3">
                Resumen Competencias
              </Text>
              <Box h="280px" w="100%" minH="280px" minW="300px" position="relative">
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={[
                    { subject: 'Prospección', score: 4.2, fullMark: 5 },
                    { subject: 'Diagnóstico', score: 3.8, fullMark: 5 },
                    { subject: 'Prop. Valor', score: 4.0, fullMark: 5 },
                    { subject: 'Objeciones', score: 3.5, fullMark: 5 },
                    { subject: 'Neg. y Cierre', score: 4.5, fullMark: 5 },
                    { subject: 'Gestión Ctas.', score: 3.7, fullMark: 5 },
                    { subject: 'Datos', score: 4.1, fullMark: 5 },
                    { subject: 'Compromiso', score: 4.6, fullMark: 5 },
                  ]} cx="50%" cy="50%" outerRadius="70%">
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#64748b' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                    <Radar dataKey="score" stroke="#0054A6" fill="#0054A6" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </Box>
            </GlassPanel>
          </VStack>
        </Flex>
      </Box>
    </Shell>
  )
}
