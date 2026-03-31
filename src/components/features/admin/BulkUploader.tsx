'use client'

import { useState, useRef, useCallback } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { GlassPanel } from '@/components/atoms/GlassPanel'
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle, X } from 'lucide-react'
import * as XLSX from 'xlsx'

interface ParsedRow {
  [key: string]: string | number
}

interface BulkUploaderProps {
  onImport: (data: ParsedRow[]) => void
  expectedColumns?: string[]
}

export const BulkUploader = ({
  onImport,
  expectedColumns = ['nombre', 'email', 'departamento', 'rol'],
}: BulkUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<ParsedRow[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const validTypes = [
    'text/csv',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
  ]
  const validExtensions = ['.csv', '.xlsx', '.xls']

  const isValidFile = (f: File) => {
    const ext = f.name.substring(f.name.lastIndexOf('.')).toLowerCase()
    return validTypes.includes(f.type) || validExtensions.includes(ext)
  }

  const parseFile = useCallback(async (f: File) => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await f.arrayBuffer()
      const workbook = XLSX.read(data)
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const json = XLSX.utils.sheet_to_json<ParsedRow>(sheet)

      if (json.length === 0) {
        setError('El archivo no contiene datos.')
        setPreview([])
        return
      }

      const headers = Object.keys(json[0]).map((h) => h.toLowerCase().trim())
      const missingCols = expectedColumns.filter(
        (col) => !headers.includes(col.toLowerCase())
      )

      if (missingCols.length > 0) {
        setError(`Columnas faltantes: ${missingCols.join(', ')}`)
      }

      setPreview(json.slice(0, 5))
      setFile(f)
    } catch {
      setError('Error al leer el archivo. Verifica el formato.')
      setPreview([])
    } finally {
      setIsLoading(false)
    }
  }, [expectedColumns])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile && isValidFile(droppedFile)) {
        parseFile(droppedFile)
      } else {
        setError('Formato no soportado. Usa archivos .csv o .xlsx')
      }
    },
    [parseFile]
  )

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected && isValidFile(selected)) {
      parseFile(selected)
    } else if (selected) {
      setError('Formato no soportado. Usa archivos .csv o .xlsx')
    }
  }

  const handleConfirm = () => {
    if (preview.length > 0) {
      // Re-parse full file for import
      if (file) {
        file.arrayBuffer().then((data) => {
          const workbook = XLSX.read(data)
          const sheet = workbook.Sheets[workbook.SheetNames[0]]
          const json = XLSX.utils.sheet_to_json<ParsedRow>(sheet)
          onImport(json)
        })
      }
    }
  }

  const handleClear = () => {
    setFile(null)
    setPreview([])
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <GlassPanel p={6}>
      <Text
        fontSize="lg"
        fontWeight="bold"
        fontFamily="'Outfit', sans-serif"
        color="white"
        mb={4}
      >
        Importar Usuarios
      </Text>

      {/* Drop zone */}
      {!file && (
        <Box
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          gap={3}
          p={10}
          borderRadius="xl"
          border="2px dashed"
          borderColor={isDragging ? '#00B4D8' : 'rgba(51, 65, 85, 0.5)'}
          bg={isDragging ? 'rgba(0, 180, 216, 0.05)' : 'rgba(30, 41, 59, 0.2)'}
          cursor="pointer"
          transition="all 0.2s ease"
          _hover={{
            borderColor: 'rgba(0, 180, 216, 0.5)',
            bg: 'rgba(0, 180, 216, 0.03)',
          }}
        >
          <Upload size={36} color={isDragging ? '#00B4D8' : '#475569'} />
          <Text fontSize="sm" color="#94a3b8" textAlign="center">
            Arrastra un archivo aquí o haz clic para seleccionar
          </Text>
          <Text fontSize="xs" color="#475569">
            Formatos soportados: .csv, .xlsx
          </Text>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </Box>
      )}

      {/* Error */}
      {error && (
        <Box
          display="flex"
          alignItems="center"
          gap={2}
          mt={3}
          p={3}
          borderRadius="lg"
          bg="rgba(239, 68, 68, 0.1)"
          border="1px solid"
          borderColor="rgba(239, 68, 68, 0.2)"
        >
          <AlertCircle size={16} color="#f87171" />
          <Text fontSize="sm" color="#f87171">{error}</Text>
        </Box>
      )}

      {/* File preview */}
      {file && preview.length > 0 && (
        <Box mt={4}>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
            <Box display="flex" alignItems="center" gap={2}>
              <FileSpreadsheet size={18} color="#22c55e" />
              <Text fontSize="sm" color="white" fontWeight="medium">
                {file.name}
              </Text>
              <Text fontSize="xs" color="#64748b">
                ({(file.size / 1024).toFixed(1)} KB)
              </Text>
            </Box>
            <Box
              as="button"
              onClick={handleClear}
              p={2}
              minW="44px"
              minH="44px"
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="md"
              cursor="pointer"
              color="#64748b"
              _hover={{ color: '#f87171', bg: 'rgba(239, 68, 68, 0.1)' }}
            >
              <X size={16} />
            </Box>
          </Box>

          {/* Data preview table */}
          <Box overflowX="auto" borderRadius="lg" border="1px solid" borderColor="rgba(51, 65, 85, 0.3)">
            <Box as="table" w="100%" fontSize="xs">
              <Box as="thead">
                <Box as="tr" bg="rgba(15, 23, 42, 0.5)">
                  {Object.keys(preview[0]).map((key) => (
                    <Box as="th" key={key} px={3} py={2} textAlign="left" color="#64748b" fontWeight="semibold">
                      {key}
                    </Box>
                  ))}
                </Box>
              </Box>
              <Box as="tbody">
                {preview.map((row, i) => (
                  <Box
                    as="tr"
                    key={i}
                    borderTop="1px solid"
                    borderColor="rgba(51, 65, 85, 0.15)"
                  >
                    {Object.values(row).map((val, j) => (
                      <Box as="td" key={j} px={3} py={2} color="#94a3b8">
                        {String(val)}
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          <Text fontSize="xs" color="#475569" mt={2}>
            Mostrando las primeras {preview.length} filas como vista previa.
          </Text>

          {/* Confirm button */}
          <Box display="flex" justifyContent="flex-end" mt={4}>
            <Box
              as="button"
              onClick={handleConfirm}
              display="flex"
              alignItems="center"
              gap={2}
              px={5}
              py={3}
              borderRadius="xl"
              fontSize="sm"
              fontWeight="semibold"
              bg="#22c55e"
              color="white"
              cursor="pointer"
              transition="all 0.2s ease"
              _hover={{ bg: '#16a34a', transform: 'translateY(-1px)' }}
            >
              <CheckCircle size={16} />
              Confirmar Importación
            </Box>
          </Box>
        </Box>
      )}
    </GlassPanel>
  )
}
