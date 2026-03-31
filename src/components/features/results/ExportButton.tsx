'use client'

import { useState } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { Download, Loader2 } from 'lucide-react'

interface ExportButtonProps {
  onExport: () => Promise<void>
  label?: string
}

export const ExportButton = ({
  onExport,
  label = 'Descargar Reporte Excel',
}: ExportButtonProps) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    if (isLoading) return
    setIsLoading(true)
    try {
      await onExport()
    } catch (err) {
      console.error('Error al exportar:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
      as="button"
      onClick={handleClick}
      display="inline-flex"
      alignItems="center"
      gap={2}
      px={5}
      py={3}
      borderRadius="xl"
      fontSize="sm"
      fontWeight="semibold"
      color="white"
      cursor={isLoading ? 'wait' : 'pointer'}
      bgGradient="to-r"
      gradientFrom="#00B4D8"
      gradientTo="#0891b2"
      transition="all 0.2s ease"
      shadow="0 2px 8px rgba(0, 180, 216, 0.25)"
      opacity={isLoading ? 0.7 : 1}
      _hover={
        isLoading
          ? {}
          : {
              transform: 'translateY(-1px)',
              shadow: '0 4px 16px rgba(0, 180, 216, 0.35)',
              gradientFrom: '#00B4D8',
              gradientTo: '#00B4D8',
            }
      }
      _active={
        isLoading
          ? {}
          : {
              transform: 'translateY(0)',
              shadow: '0 2px 8px rgba(0, 180, 216, 0.25)',
            }
      }
    >
      {isLoading ? (
        <Box animation="spin 1s linear infinite">
          <Loader2 size={16} />
        </Box>
      ) : (
        <Download size={16} />
      )}
      <Text>{isLoading ? 'Generando...' : label}</Text>
    </Box>
  )
}
