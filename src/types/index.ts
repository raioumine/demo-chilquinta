// =============================================================
// Chilquinta Energía - Desarrollo Comercial - Core Types
// =============================================================

export type EvaluationType = 'self' | 'boss' | 'peer'
export type AssignmentStatus = 'pending' | 'in_progress' | 'completed'
export type CycleStatus = 'draft' | 'active' | 'closed'

// 5 canales comerciales Chilquinta Energía
export type Channel = 'Residencial' | 'Comercial' | 'Industrial' | 'Corporativo' | 'Operaciones'

// 8 competencias comerciales
export type CompetencyCategory =
  | 'prospecting'
  | 'discovery'
  | 'value_positioning'
  | 'objection_handling'
  | 'negotiation_closing'
  | 'account_management'
  | 'data_discipline'
  | 'voluntad_ganar'

// Niveles de madurez
export type MaturityLevel = 1 | 2 | 3 | 4 | 5
export const MATURITY_LABELS: Record<MaturityLevel, string> = {
  1: 'Inicial',
  2: 'En Desarrollo',
  3: 'Competente',
  4: 'Avanzado',
  5: 'Experto',
}

// Career path por canal
export const CAREER_PATHS: Record<Channel, string[]> = {
  Residencial: ['Ejecutivo Jr.', 'Ejecutivo Comercial', 'Ejecutivo Industrial', 'Key Account Corporativo', 'Gerencia Comercial'],
  Comercial: ['Ejecutivo Comercial', 'Ejecutivo Industrial', 'Key Account Corporativo', 'Gerencia Comercial'],
  Industrial: ['Ejecutivo Industrial', 'Key Account Corporativo', 'Gerencia Comercial'],
  Corporativo: ['Key Account Corporativo', 'Gerencia Comercial'],
  Operaciones: ['Analista Jr.', 'Analista', 'Coord. Revenue', 'Líder Estrategia', 'Gerencia Operaciones'],
}

// Siguiente posición por canal
export const NEXT_POSITION: Record<Channel, string> = {
  Residencial: 'Ejecutivo Comercial',
  Comercial: 'Ejecutivo Industrial',
  Industrial: 'Key Account Corporativo',
  Corporativo: 'Gerencia Comercial',
  Operaciones: 'Coord. Revenue / Líder Estrategia',
}

export interface User {
  id: string
  email: string
  name: string
  role: string
  channel: Channel
  is_admin: boolean
  created_at: string
  avatar_style?: string
}

export interface EvaluationCycle {
  id: string
  name: string
  description: string | null
  start_date: string
  end_date: string
  status: CycleStatus
  created_at: string
}

export interface Skill {
  id: string
  name: string
  competency: CompetencyCategory
}

export interface Behavior {
  id: number
  skill_id: string
  text: string
  channel: Channel
}

export interface Question {
  id: number
  category: CompetencyCategory
  skill: string
  text: string
  order_index: number
  cycle_id: string
}

export interface EvaluationAssignment {
  id: string
  cycle_id: string
  evaluator_id: string
  evaluatee_id: string
  type: EvaluationType
  status: AssignmentStatus
  completed_at: string | null
  created_at: string
}

export interface AssignmentWithDetails extends EvaluationAssignment {
  evaluatee: User
  evaluator: User
  cycle: EvaluationCycle
}

export interface Answer {
  id: string
  assignment_id: string
  question_id: number
  value: number
  created_at: string
}

/** Aggregated score for one competency category */
export interface CompetencyScore {
  category: CompetencyCategory
  selfScore: number | null
  teamScore: number
  bossScore: number | null
  peerScore: number | null
  gap: number
}

/** Full results for one evaluated user */
export interface UserResults {
  user: User
  competencies: CompetencyScore[]
  overallSelf: number | null
  overallTeam: number
  overallGap: number
}

/** Dashboard KPIs */
export interface DashboardStats {
  totalUsers: number
  totalAssignments: number
  completedAssignments: number
  completionRate: number
  averageScoreBySelf: number
  averageScoreByTeam: number
  averageGap: number
  competencyAverages: {
    category: CompetencyCategory
    selfAvg: number
    teamAvg: number
  }[]
}

/** Pipeline de talento */
export type ReadinessLevel = 'SHORT TERM' | 'MEDIUM TERM' | 'LONG TERM' | 'NOT READY'

export interface PipelineEntry {
  user: User
  channel: Channel
  nextPosition: string
  overallScore: number
  voluntadGanar: number
  readiness: ReadinessLevel
  date: string
}

/** Row in the Excel detail sheet */
export interface ExcelDetailRow {
  evaluatee: string
  evaluator: string
  type: EvaluationType
  category: CompetencyCategory
  question: string
  value: number
}

/** Row in the Excel summary sheet */
export interface ExcelSummaryRow {
  name: string
  channel: Channel
  role: string
  prospecting_self: number | null
  prospecting_team: number
  discovery_self: number | null
  discovery_team: number
  value_positioning_self: number | null
  value_positioning_team: number
  objection_handling_self: number | null
  objection_handling_team: number
  negotiation_closing_self: number | null
  negotiation_closing_team: number
  account_management_self: number | null
  account_management_team: number
  data_discipline_self: number | null
  data_discipline_team: number
  voluntad_ganar_self: number | null
  voluntad_ganar_team: number
  overall_self: number | null
  overall_team: number
  gap: number
}
