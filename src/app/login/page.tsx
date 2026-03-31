'use client'

import { Box, Flex, Text, Input, VStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { Lock, User, Zap } from 'lucide-react'
import { BackgroundBlobs } from '@/components/atoms/BackgroundBlobs'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { useState } from 'react'

export default function LoginPage() {
  const { t } = useTranslation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Login:', { username, password })
  }

  return (
    <Flex
      h="100vh"
      w="100vw"
      bg="bg.canvas"
      alignItems="center"
      justifyContent="center"
      position="relative"
      overflow="hidden"
    >
      <BackgroundBlobs />

      <GlassPanel
        w={{ base: '90%', sm: '420px' }}
        p="8"
        position="relative"
        zIndex={1}
      >
        <VStack gap="6" as="form" onSubmit={handleSubmit}>
          {/* Logo */}
          <VStack gap="3">
            <Flex
              w="60px"
              h="60px"
              borderRadius="xl"
              bg="blue.500"
              alignItems="center"
              justifyContent="center"
            >
              <Zap size={28} color="white" fill="white" />
            </Flex>
            <Box textAlign="center">
              <Text
                fontSize="xl"
                fontWeight="bold"
                fontFamily="heading"
                bgGradient="to-r"
                gradientFrom="blue.500"
                gradientTo="cyan.500"
                bgClip="text"
                mb="1"
              >
                {t('login.title')}
              </Text>
              <Text fontSize="sm" color="fg.muted">
                {t('login.subtitle')}
              </Text>
            </Box>
          </VStack>

          {/* Username */}
          <Box w="100%">
            <Text fontSize="sm" fontWeight="500" color="fg.default" mb="1.5">
              {t('login.username')}
            </Text>
            <Flex
              alignItems="center"
              gap="3"
              px="4"
              h="11"
              bg="bg.muted"
              borderRadius="lg"
              border="1px solid"
              borderColor="border.subtle"
              transition="all 0.2s"
              _focusWithin={{ borderColor: 'blue.500', shadow: '0 0 0 1px var(--chakra-colors-blue-500)' }}
            >
              <User size={16} color="var(--chakra-colors-fg-muted)" />
              <Input
                variant="flushed"
                placeholder="usuario@chilquinta.cl"
                fontSize="sm"
                color="fg.default"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                _placeholder={{ color: 'fg.muted' }}
              />
            </Flex>
          </Box>

          {/* Password */}
          <Box w="100%">
            <Text fontSize="sm" fontWeight="500" color="fg.default" mb="1.5">
              {t('login.password')}
            </Text>
            <Flex
              alignItems="center"
              gap="3"
              px="4"
              h="11"
              bg="bg.muted"
              borderRadius="lg"
              border="1px solid"
              borderColor="border.subtle"
              transition="all 0.2s"
              _focusWithin={{ borderColor: 'blue.500', shadow: '0 0 0 1px var(--chakra-colors-blue-500)' }}
            >
              <Lock size={16} color="var(--chakra-colors-fg-muted)" />
              <Input
                variant="flushed"
                type="password"
                placeholder="********"
                fontSize="sm"
                color="fg.default"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                _placeholder={{ color: 'fg.muted' }}
              />
            </Flex>
          </Box>

          {/* Login button */}
          <Box
            as="button"
            w="100%"
            h="11"
            borderRadius="lg"
            bgGradient="to-r"
            gradientFrom="blue.500"
            gradientTo="cyan.500"
            color="white"
            fontWeight="600"
            fontSize="sm"
            fontFamily="heading"
            cursor="pointer"
            transition="all 0.2s"
            _hover={{ opacity: 0.9, transform: 'translateY(-1px)', shadow: 'lg' }}
            _active={{ transform: 'translateY(0)' }}
          >
            {t('login.button')}
          </Box>

          {/* Forgot password */}
          <Text
            fontSize="xs"
            color="fg.muted"
            cursor="pointer"
            _hover={{ color: 'blue.500' }}
            transition="color 0.2s"
          >
            {t('login.forgotPassword')}
          </Text>
        </VStack>
      </GlassPanel>
    </Flex>
  )
}
