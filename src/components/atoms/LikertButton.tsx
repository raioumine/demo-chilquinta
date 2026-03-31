'use client'

import { Box, Text } from '@chakra-ui/react'

interface LikertButtonProps {
  value: number
  label?: string
  isActive: boolean
  onClick: () => void
}

export const LikertButton = ({ value, label, isActive, onClick }: LikertButtonProps) => {
  return (
    <Box
      as="button"
      onClick={onClick}
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={1}
      cursor="pointer"
      role="radio"
      aria-checked={isActive}
      aria-label={`Puntuación ${value}${label ? `: ${label}` : ''}`}
      transition="all 0.2s ease"
      transform={isActive ? 'scale(1.05)' : 'scale(1)'}
      _hover={{
        transform: isActive ? 'scale(1.05)' : 'scale(1.03)',
      }}
    >
      <Box
        w={{ base: '44px', md: '56px' }}
        h={{ base: '44px', md: '56px' }}
        display="flex"
        alignItems="center"
        justifyContent="center"
        borderRadius="xl"
        fontSize={{ base: 'lg', md: 'xl' }}
        fontWeight="bold"
        border="2px solid"
        transition="all 0.2s ease"
        bg={isActive ? 'rgba(147, 51, 234, 0.8)' : 'rgba(30, 41, 59, 0.4)'}
        borderColor={isActive ? '#0054A6' : 'rgba(51, 65, 85, 0.6)'}
        color={isActive ? 'white' : '#94a3b8'}
        shadow={isActive ? '0 0 20px rgba(168, 85, 247, 0.4)' : 'none'}
        _hover={{
          borderColor: isActive ? '#0054A6' : 'rgba(100, 116, 139, 0.6)',
          bg: isActive ? 'rgba(147, 51, 234, 0.8)' : 'rgba(30, 41, 59, 0.6)',
        }}
      >
        {value}
      </Box>
      {label && (
        <Text
          fontSize="xs"
          color="#94a3b8"
          textAlign="center"
          maxW="60px"
          lineHeight="tight"
        >
          {label}
        </Text>
      )}
    </Box>
  )
}
