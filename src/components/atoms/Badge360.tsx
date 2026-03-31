'use client'

import { Box } from '@chakra-ui/react'

type BadgeType = 'self' | 'boss' | 'peer' | 'pending' | 'completed' | 'in_progress'

interface Badge360Props {
  type: BadgeType
}

const badgeConfig: Record<BadgeType, { bg: string; color: string; label: string }> = {
  self: { bg: 'rgba(168, 85, 247, 0.2)', color: '#0054A6', label: 'Autoevaluación' },
  boss: { bg: 'rgba(0, 180, 216, 0.2)', color: '#00B4D8', label: 'Jefatura' },
  peer: { bg: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', label: 'Par' },
  pending: { bg: 'rgba(100, 116, 139, 0.2)', color: '#94a3b8', label: 'Pendiente' },
  completed: { bg: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', label: 'Completada' },
  in_progress: { bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', label: 'En Progreso' },
}

export const Badge360 = ({ type }: Badge360Props) => {
  const config = badgeConfig[type]

  return (
    <Box
      as="span"
      display="inline-flex"
      alignItems="center"
      px={3}
      py={1}
      borderRadius="full"
      fontSize="xs"
      fontWeight="semibold"
      bg={config.bg}
      color={config.color}
      border="1px solid"
      borderColor={config.color}
      letterSpacing="0.025em"
      textTransform="capitalize"
    >
      {config.label}
    </Box>
  )
}
