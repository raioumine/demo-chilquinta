export type EvaluationType = 'self' | 'boss' | 'peer'
export type EvaluationStatus = 'pending' | 'in_progress' | 'completed'

export interface User {
  id: string
  name: string
  email: string
  role: string
  channel: string
}

export interface EvaluationAssignment {
  id: string
  evaluatorId: string
  evaluateeId: string
  type: EvaluationType
  status: EvaluationStatus
  completedAt?: string
}

export interface Question {
  id: number
  category: string
  text: string
}

export interface Answer {
  questionId: number
  value: number // 1-5
}

export interface EvaluationResult {
  assignmentId: string
  answers: Answer[]
  submittedAt: string
}

export interface CompetencyScore {
  category: string
  selfScore: number
  teamScore: number
}
