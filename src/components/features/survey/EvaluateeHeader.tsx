'use client'

import { Box, Text } from '@chakra-ui/react'
import { Badge360 } from '@/components/atoms/Badge360'
import { User, Briefcase, Users } from 'lucide-react'

type EvaluationType = 'self' | 'boss' | 'peer'

interface EvaluateeHeaderProps {
  name: string
  role: string
  channel: string
  evaluationType: EvaluationType
}

const typeIcons: Record<EvaluationType, React.ReactNode> = {
  self: <User size={18} />,
  boss: <Briefcase size={18} />,
  peer: <Users size={18} />,
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

export const EvaluateeHeader = ({
  name,
  role,
  channel,
  evaluationType,
}: EvaluateeHeaderProps) => {
  return (
    <Box
      display="flex"
      flexDirection={{ base: 'column', sm: 'row' }}
      alignItems={{ base: 'flex-start', sm: 'center' }}
      gap={4}
      w="100%"
    >
      {/* Avatar */}
      <Box
        w="56px"
        h="56px"
        borderRadius="xl"
        bgGradient="to-br"
        gradientFrom="#0054A6"
        gradientTo="#00B4D8"
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexShrink={0}
      >
        <Text fontSize="lg" fontWeight="bold" color="white" fontFamily="'Outfit', sans-serif">
          {getInitials(name)}
        </Text>
      </Box>

      {/* Info */}
      <Box flex={1}>
        <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
          <Text
            fontSize="xl"
            fontWeight="bold"
            color="white"
            fontFamily="'Outfit', sans-serif"
          >
            {name}
          </Text>
          <Badge360 type={evaluationType} />
        </Box>
        <Box display="flex" alignItems="center" gap={2} mt={1} flexWrap="wrap">
          <Text fontSize="sm" color="#94a3b8">
            {role}
          </Text>
          <Box w="3px" h="3px" borderRadius="full" bg="#475569" />
          <Text fontSize="sm" color="#64748b">
            {channel}
          </Text>
        </Box>
      </Box>

      {/* Type icon */}
      <Box
        display={{ base: 'none', md: 'flex' }}
        alignItems="center"
        gap={2}
        px={3}
        py={2}
        borderRadius="lg"
        bg="rgba(30, 41, 59, 0.4)"
        border="1px solid"
        borderColor="rgba(51, 65, 85, 0.3)"
        color="#94a3b8"
      >
        {typeIcons[evaluationType]}
        <Text fontSize="xs" color="#94a3b8">
          {evaluationType === 'self'
            ? 'Autoevaluación'
            : evaluationType === 'boss'
              ? 'Evaluación Jefatura'
              : 'Evaluación de Par'}
        </Text>
      </Box>
    </Box>
  )
}
