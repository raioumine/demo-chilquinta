'use client'
import { IconButton, Tooltip } from '@chakra-ui/react'
import { useTheme } from 'next-themes'
import { useTranslation } from 'react-i18next'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const { t } = useTranslation()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const label = theme === 'dark' ? t('theme.light') : t('theme.dark')

  return (
    <Tooltip.Root openDelay={200} closeDelay={0}>
      <Tooltip.Trigger asChild>
        <IconButton
          aria-label={t('theme.toggle')}
          onClick={toggleTheme}
          variant="ghost"
          size="md"
          color="fg.muted"
          _hover={{ color: 'fg.default', bg: 'bg.muted' }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </IconButton>
      </Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content
          bg="gray.900"
          color="white"
          px="3"
          py="1.5"
          borderRadius="md"
          fontSize="xs"
          fontWeight="medium"
          boxShadow="lg"
        >
          {label}
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  )
}
