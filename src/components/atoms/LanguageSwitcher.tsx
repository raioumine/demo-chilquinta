'use client'
import { Button, Menu, Portal } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0]

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode)
    localStorage.setItem('language', langCode)
  }

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button
          variant="ghost"
          size="md"
          color="fg.muted"
          _hover={{ color: 'fg.default', bg: 'bg.muted' }}
        >
          {currentLang.label}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content bg="bg.surface" borderColor="border.subtle">
            {languages.map((lang) => (
              <Menu.Item
                key={lang.code}
                value={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                bg={lang.code === i18n.language ? 'bg.muted' : 'transparent'}
              >
                {lang.label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}
