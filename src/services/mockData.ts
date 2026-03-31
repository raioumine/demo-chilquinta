import type {
  User,
  EvaluationCycle,
  Question,
  EvaluationAssignment,
  Answer,
  CompetencyCategory,
  Channel,
  PipelineEntry,
} from '@/types'

// =============================================================
// Users — Chilquinta Energía commercial team across 5 channels
// =============================================================
export const mockUsers: User[] = [
  {
    id: 'u-001',
    email: 'carolina.vasquez@chilquinta.cl',
    name: 'Carolina Vásquez',
    role: 'Gerente Comercial',
    channel: 'Corporativo',
    is_admin: true,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-002',
    email: 'carlos.munoz@chilquinta.cl',
    name: 'Carlos Muñoz',
    role: 'Ejecutivo Residencial',
    channel: 'Residencial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-003',
    email: 'andrea.fuentes@chilquinta.cl',
    name: 'Andrea Fuentes',
    role: 'Ejecutivo Comercial',
    channel: 'Comercial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-004',
    email: 'jorge.carrasco@chilquinta.cl',
    name: 'Jorge Carrasco',
    role: 'Ejecutivo Industrial',
    channel: 'Industrial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-005',
    email: 'maria.bravo@chilquinta.cl',
    name: 'María Bravo',
    role: 'Key Account Corporativo',
    channel: 'Corporativo',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-006',
    email: 'ricardo.espinoza@chilquinta.cl',
    name: 'Ricardo Espinoza',
    role: 'Analista de Revenue',
    channel: 'Operaciones',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-007',
    email: 'valentina.saez@chilquinta.cl',
    name: 'Valentina Sáez',
    role: 'Líder Comercial',
    channel: 'Comercial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-008',
    email: 'felipe.araya@chilquinta.cl',
    name: 'Felipe Araya',
    role: 'Ejecutivo Residencial Senior',
    channel: 'Residencial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-009',
    email: 'catalina.meza@chilquinta.cl',
    name: 'Catalina Meza',
    role: 'Ejecutivo Industrial Senior',
    channel: 'Industrial',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'u-010',
    email: 'nicolas.pizarro@chilquinta.cl',
    name: 'Nicolás Pizarro',
    role: 'Coordinador de Operaciones',
    channel: 'Operaciones',
    is_admin: false,
    created_at: '2026-01-15T10:00:00Z',
  },
]

// =============================================================
// Evaluation Cycle
// =============================================================
export const mockCycle: EvaluationCycle = {
  id: 'cycle-001',
  name: 'Evaluación de Competencias Comerciales — Q1 2026',
  description: 'Evaluación de competencias comerciales del equipo de ventas Chilquinta Energía. Participan todos los canales.',
  start_date: '2026-03-01',
  end_date: '2026-03-31',
  status: 'active',
  created_at: '2026-02-20T08:00:00Z',
}

// =============================================================
// Questions — Channel-specific behaviors
// =============================================================
export const mockQuestions: Question[] = [
  // --- 1. PROSPECCIÓN Y PIPELINE ---
  { id: 1, category: 'prospecting', skill: 'Identificación de Oportunidades', text: 'Identifica clientes con potencial de mayor consumo energético', order_index: 1, cycle_id: 'cycle-001' },
  { id: 2, category: 'prospecting', skill: 'Identificación de Oportunidades', text: 'Reconoce señales de necesidad de nuevos servicios eléctricos', order_index: 2, cycle_id: 'cycle-001' },
  { id: 3, category: 'prospecting', skill: 'Gestión de Pipeline', text: 'Registra clientes con potencial de cuenta en el sistema', order_index: 3, cycle_id: 'cycle-001' },
  { id: 4, category: 'prospecting', skill: 'Gestión de Pipeline', text: 'Da seguimiento a cotizaciones pendientes dentro de 48hrs', order_index: 4, cycle_id: 'cycle-001' },

  // --- 2. DIAGNÓSTICO Y LEVANTAMIENTO ---
  { id: 5, category: 'discovery', skill: 'Técnicas de Diagnóstico', text: 'Consulta sobre tipo de consumo y necesidades energéticas del cliente', order_index: 5, cycle_id: 'cycle-001' },
  { id: 6, category: 'discovery', skill: 'Técnicas de Diagnóstico', text: 'Identifica si es un requerimiento puntual o una necesidad recurrente', order_index: 6, cycle_id: 'cycle-001' },
  { id: 7, category: 'discovery', skill: 'Mapeo de Stakeholders', text: 'Identifica si el cliente representa a una empresa o es particular', order_index: 7, cycle_id: 'cycle-001' },

  // --- 3. PROPUESTA DE VALOR ---
  { id: 8, category: 'value_positioning', skill: 'Presentación de Valor', text: 'Explica los beneficios de los servicios de Chilquinta vs alternativas', order_index: 8, cycle_id: 'cycle-001' },
  { id: 9, category: 'value_positioning', skill: 'Presentación de Valor', text: 'Conecta soluciones energéticas con la necesidad específica del cliente', order_index: 9, cycle_id: 'cycle-001' },
  { id: 10, category: 'value_positioning', skill: 'Diferenciación', text: 'Articula ventajas competitivas de forma profesional', order_index: 10, cycle_id: 'cycle-001' },

  // --- 4. MANEJO DE OBJECIONES ---
  { id: 11, category: 'objection_handling', skill: 'Manejo de Objeciones', text: 'Responde a objeciones de precio comparando el valor total del servicio', order_index: 11, cycle_id: 'cycle-001' },
  { id: 12, category: 'objection_handling', skill: 'Manejo de Objeciones', text: 'Ofrece alternativas cuando el cliente considera el servicio costoso', order_index: 12, cycle_id: 'cycle-001' },
  { id: 13, category: 'objection_handling', skill: 'Resiliencia', text: 'Mantiene actitud profesional después de un rechazo o queja', order_index: 13, cycle_id: 'cycle-001' },

  // --- 5. NEGOCIACIÓN Y CIERRE ---
  { id: 14, category: 'negotiation_closing', skill: 'Cierre de Venta', text: 'Detecta señales de decisión y actúa para cerrar', order_index: 14, cycle_id: 'cycle-001' },
  { id: 15, category: 'negotiation_closing', skill: 'Cierre de Venta', text: 'Utiliza técnicas de cierre adaptadas al perfil del cliente', order_index: 15, cycle_id: 'cycle-001' },
  { id: 16, category: 'negotiation_closing', skill: 'Negociación', text: 'Negocia condiciones manteniendo margen y satisfacción del cliente', order_index: 16, cycle_id: 'cycle-001' },

  // --- 6. GESTIÓN DE CUENTAS ---
  { id: 17, category: 'account_management', skill: 'Retención', text: 'Contacta clientes inactivos para reactivar la relación comercial', order_index: 17, cycle_id: 'cycle-001' },
  { id: 18, category: 'account_management', skill: 'Desarrollo de Cuentas', text: 'Identifica oportunidades de cross-sell y up-sell en clientes actuales', order_index: 18, cycle_id: 'cycle-001' },
  { id: 19, category: 'account_management', skill: 'Servicio Post-Venta', text: 'Resuelve incidencias de forma proactiva antes de que escalen', order_index: 19, cycle_id: 'cycle-001' },

  // --- 7. DISCIPLINA DE DATOS ---
  { id: 20, category: 'data_discipline', skill: 'Registro y CRM', text: 'Registra todas las interacciones en CRM el mismo día', order_index: 20, cycle_id: 'cycle-001' },
  { id: 21, category: 'data_discipline', skill: 'Análisis de Datos', text: 'Utiliza datos para priorizar clientes y optimizar tiempo', order_index: 21, cycle_id: 'cycle-001' },

  // --- 8. COMPROMISO CON RESULTADOS ---
  { id: 22, category: 'voluntad_ganar', skill: 'Compromiso Comercial', text: 'Demuestra energía y compromiso consistentes por alcanzar resultados', order_index: 22, cycle_id: 'cycle-001' },
  { id: 23, category: 'voluntad_ganar', skill: 'Compromiso Comercial', text: 'Busca superar metas, no solo cumplirlas', order_index: 23, cycle_id: 'cycle-001' },
]

// =============================================================
// Helper: build assignments for each user
// Each user gets: 1 self + 1 boss + 2 peers = 4 assignments
// =============================================================

function buildAssignments(): EvaluationAssignment[] {
  const assignments: EvaluationAssignment[] = []
  let counter = 0

  const bossMap: Record<string, string> = {
    'u-002': 'u-001',
    'u-003': 'u-001',
    'u-004': 'u-001',
    'u-005': 'u-001',
    'u-006': 'u-001',
    'u-007': 'u-003',
    'u-008': 'u-002',
    'u-009': 'u-004',
    'u-010': 'u-006',
    'u-001': 'u-005',
  }

  const peerMap: Record<string, string[]> = {
    'u-001': ['u-005', 'u-006'],
    'u-002': ['u-008', 'u-003'],
    'u-003': ['u-007', 'u-002'],
    'u-004': ['u-009', 'u-005'],
    'u-005': ['u-004', 'u-001'],
    'u-006': ['u-010', 'u-001'],
    'u-007': ['u-003', 'u-008'],
    'u-008': ['u-002', 'u-007'],
    'u-009': ['u-004', 'u-010'],
    'u-010': ['u-006', 'u-009'],
  }

  for (const user of mockUsers) {
    counter++
    assignments.push({
      id: `assign-${String(counter).padStart(3, '0')}`,
      cycle_id: 'cycle-001',
      evaluator_id: user.id,
      evaluatee_id: user.id,
      type: 'self',
      status: counter <= 6 ? 'completed' : 'pending',
      completed_at: counter <= 6 ? '2026-03-08T18:00:00Z' : null,
      created_at: '2026-03-01T08:00:00Z',
    })

    counter++
    const bossId = bossMap[user.id]
    assignments.push({
      id: `assign-${String(counter).padStart(3, '0')}`,
      cycle_id: 'cycle-001',
      evaluator_id: bossId,
      evaluatee_id: user.id,
      type: 'boss',
      status: counter <= 12 ? 'completed' : 'in_progress',
      completed_at: counter <= 12 ? '2026-03-09T12:00:00Z' : null,
      created_at: '2026-03-01T08:00:00Z',
    })

    const peers = peerMap[user.id]
    for (const peerId of peers) {
      counter++
      assignments.push({
        id: `assign-${String(counter).padStart(3, '0')}`,
        cycle_id: 'cycle-001',
        evaluator_id: peerId,
        evaluatee_id: user.id,
        type: 'peer',
        status: counter <= 20 ? 'completed' : 'pending',
        completed_at: counter <= 20 ? '2026-03-09T15:00:00Z' : null,
        created_at: '2026-03-01T08:00:00Z',
      })
    }
  }

  return assignments
}

export const mockAssignments: EvaluationAssignment[] = buildAssignments()

// =============================================================
// Answers
// =============================================================
function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function buildAnswers(): Answer[] {
  const answers: Answer[] = []
  const rng = seededRandom(42)
  let answerCounter = 0

  const completedAssignments = mockAssignments.filter(a => a.status === 'completed')

  for (const assignment of completedAssignments) {
    for (const question of mockQuestions) {
      answerCounter++
      let baseMin: number
      let baseMax: number
      if (assignment.type === 'self') {
        baseMin = 3
        baseMax = 5
      } else {
        baseMin = 2
        baseMax = 5
      }
      const value = Math.floor(rng() * (baseMax - baseMin + 1)) + baseMin

      answers.push({
        id: `answer-${String(answerCounter).padStart(4, '0')}`,
        assignment_id: assignment.id,
        question_id: question.id,
        value,
        created_at: assignment.completed_at || '2026-03-09T15:00:00Z',
      })
    }
  }

  return answers
}

export const mockAnswers: Answer[] = buildAnswers()

// =============================================================
// Competency label map
// =============================================================
export const COMPETENCY_LABELS: Record<CompetencyCategory, string> = {
  prospecting: 'Prospección y Pipeline',
  discovery: 'Diagnóstico y Levantamiento',
  value_positioning: 'Propuesta de Valor',
  objection_handling: 'Manejo de Objeciones',
  negotiation_closing: 'Negociación y Cierre',
  account_management: 'Gestión de Cuentas',
  data_discipline: 'Disciplina de Datos',
  voluntad_ganar: 'Compromiso con Resultados',
}

export const COMPETENCY_CATEGORIES: CompetencyCategory[] = [
  'prospecting',
  'discovery',
  'value_positioning',
  'objection_handling',
  'negotiation_closing',
  'account_management',
  'data_discipline',
  'voluntad_ganar',
]

// =============================================================
// Channel labels
// =============================================================
export const CHANNEL_LABELS: Record<Channel, string> = {
  Residencial: 'Residencial / Hogares',
  Comercial: 'Comercial / PyME',
  Industrial: 'Industrial / Gran Empresa',
  Corporativo: 'Corporativo / Key Accounts',
  Operaciones: 'Operaciones / Revenue & Estrategia',
}

// =============================================================
// Pipeline mock data
// =============================================================
export const mockPipeline: PipelineEntry[] = [
  { user: mockUsers[1], channel: 'Residencial', nextPosition: 'Ejecutivo Comercial', overallScore: 4.2, voluntadGanar: 4.5, readiness: 'SHORT TERM', date: '2026-03-15' },
  { user: mockUsers[2], channel: 'Comercial', nextPosition: 'Ejecutivo Industrial', overallScore: 3.8, voluntadGanar: 4.0, readiness: 'MEDIUM TERM', date: '2026-03-15' },
  { user: mockUsers[3], channel: 'Industrial', nextPosition: 'Key Account Corporativo', overallScore: 4.5, voluntadGanar: 4.8, readiness: 'SHORT TERM', date: '2026-03-15' },
  { user: mockUsers[4], channel: 'Corporativo', nextPosition: 'Gerencia Comercial', overallScore: 3.5, voluntadGanar: 3.2, readiness: 'LONG TERM', date: '2026-03-15' },
  { user: mockUsers[5], channel: 'Operaciones', nextPosition: 'Coordinador de Revenue', overallScore: 4.0, voluntadGanar: 3.8, readiness: 'MEDIUM TERM', date: '2026-03-15' },
  { user: mockUsers[6], channel: 'Comercial', nextPosition: 'Ejecutivo Industrial', overallScore: 4.6, voluntadGanar: 4.9, readiness: 'SHORT TERM', date: '2026-03-15' },
  { user: mockUsers[7], channel: 'Residencial', nextPosition: 'Ejecutivo Comercial', overallScore: 2.8, voluntadGanar: 2.5, readiness: 'NOT READY', date: '2026-03-15' },
  { user: mockUsers[8], channel: 'Industrial', nextPosition: 'Key Account Corporativo', overallScore: 3.9, voluntadGanar: 4.2, readiness: 'MEDIUM TERM', date: '2026-03-15' },
]
