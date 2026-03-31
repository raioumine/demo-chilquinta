'use client'

import { useState, useMemo } from 'react'
import { Box, Text, Input } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { Badge360 } from '@/components/atoms/Badge360'
import { Search, Users } from 'lucide-react'

interface UserRow {
  id: string
  name: string
  email: string
  channel: string
  role: string
  assignedEvaluations: number
  completedEvaluations: number
  status: 'pending' | 'completed' | 'in_progress'
}

interface UsersTableProps {
  users: UserRow[]
}

export const UsersTable = ({ users }: UsersTableProps) => {
  const [search, setSearch] = useState('')
  const [filterDept, setFilterDept] = useState<string>('')

  const channels = useMemo(
    () => [...new Set(users.map((u) => u.channel))],
    [users]
  )

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      const matchesDept = !filterDept || u.channel === filterDept
      return matchesSearch && matchesDept
    })
  }, [users, search, filterDept])

  return (
    <GlassPanel p={0} overflow="hidden">
      {/* Header */}
      <Box p={5} borderBottom="1px solid" borderColor="rgba(51, 65, 85, 0.3)">
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={4} flexWrap="wrap" gap={3}>
          <Box display="flex" alignItems="center" gap={2}>
            <Users size={20} color="#0054A6" />
            <Text fontSize="lg" fontWeight="bold" fontFamily="'Outfit', sans-serif" color="white">
              Usuarios
            </Text>
            <Box
              px={2}
              py={0.5}
              borderRadius="full"
              bg="rgba(0, 180, 216, 0.15)"
              fontSize="xs"
              fontWeight="medium"
              color="#00B4D8"
            >
              {filtered.length}
            </Box>
          </Box>
        </Box>

        {/* Filters */}
        <Box display="flex" gap={3} flexWrap="wrap">
          <Box position="relative" flex={1} minW="200px">
            <Box position="absolute" left={3} top="50%" transform="translateY(-50%)" zIndex={1}>
              <Search size={16} color="#64748b" />
            </Box>
            <Input
              pl={10}
              placeholder="Buscar por nombre o email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              bg="rgba(30, 41, 59, 0.4)"
              border="1px solid"
              borderColor="rgba(51, 65, 85, 0.4)"
              borderRadius="lg"
              color="white"
              fontSize="sm"
              _placeholder={{ color: '#475569' }}
              _focus={{ borderColor: '#0054A6', shadow: '0 0 0 1px rgba(0, 180, 216, 0.3)' }}
            />
          </Box>
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            style={{
              padding: '10px 12px',
              minHeight: '44px',
              borderRadius: '8px',
              background: 'rgba(30, 41, 59, 0.4)',
              border: '1px solid rgba(51, 65, 85, 0.4)',
              color: 'white',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            <option value="" style={{ background: '#0f172a' }}>Todos los canales</option>
            {channels.map((dept) => (
              <option key={dept} value={dept} style={{ background: '#0f172a' }}>
                {dept}
              </option>
            ))}
          </select>
        </Box>
      </Box>

      {/* Table */}
      <Box overflowX="auto">
        <Box as="table" w="100%" minW="700px">
          <Box as="thead">
            <Box as="tr" bg="rgba(15, 23, 42, 0.4)">
              {['Nombre', 'Email', 'Canal', 'Rol', 'Evaluaciones', 'Estado'].map(
                (header) => (
                  <Box
                    as="th"
                    key={header}
                    px={4}
                    py={3}
                    textAlign="left"
                    fontSize="xs"
                    fontWeight="semibold"
                    color="#64748b"
                    textTransform="uppercase"
                    letterSpacing="wider"
                  >
                    {header}
                  </Box>
                )
              )}
            </Box>
          </Box>
          <Box as="tbody">
            {filtered.map((user) => (
              <Box
                as="tr"
                key={user.id}
                transition="all 0.15s ease"
                _hover={{ bg: 'rgba(30, 41, 59, 0.3)' }}
                borderBottom="1px solid"
                borderColor="rgba(51, 65, 85, 0.15)"
              >
                <Box as="td" px={4} py={3}>
                  <Text fontSize="sm" fontWeight="medium" color="white">
                    {user.name}
                  </Text>
                </Box>
                <Box as="td" px={4} py={3}>
                  <Text fontSize="sm" color="#94a3b8">{user.email}</Text>
                </Box>
                <Box as="td" px={4} py={3}>
                  <Text fontSize="sm" color="#94a3b8">{user.channel}</Text>
                </Box>
                <Box as="td" px={4} py={3}>
                  <Text fontSize="sm" color="#94a3b8">{user.role}</Text>
                </Box>
                <Box as="td" px={4} py={3}>
                  <Text fontSize="sm" color="#94a3b8">
                    <Text as="span" color="white" fontWeight="medium">
                      {user.completedEvaluations}
                    </Text>
                    /{user.assignedEvaluations}
                  </Text>
                </Box>
                <Box as="td" px={4} py={3}>
                  <Badge360 type={user.status} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {filtered.length === 0 && (
          <Box py={10} textAlign="center">
            <Text fontSize="sm" color="#64748b">
              No se encontraron usuarios con los filtros aplicados.
            </Text>
          </Box>
        )}
      </Box>
    </GlassPanel>
  )
}
