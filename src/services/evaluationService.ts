import type {
  EvaluationAssignment,
  AssignmentWithDetails,
  Question,
  Answer,
  UserResults,
  CompetencyScore,
  DashboardStats,
  CompetencyCategory,
  User,
} from '@/types'

import {
  mockUsers,
  mockCycle,
  mockQuestions,
  mockAssignments,
  mockAnswers,
  COMPETENCY_CATEGORIES,
} from './mockData'

// =============================================================
// Toggle: set to true once Supabase is connected
// =============================================================
const USE_SUPABASE = false

// =============================================================
// Simulated network delay for realistic UX during development
// =============================================================
function delay(ms = 300): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// =============================================================
// In-memory mutable state (simulates DB writes)
// =============================================================
let assignments = [...mockAssignments]
let answers = [...mockAnswers]

// =============================================================
// Service Functions
// =============================================================

/**
 * Get all pending/in-progress assignments where the given user is the evaluator.
 */
export async function getMyAssignments(
  userId: string
): Promise<AssignmentWithDetails[]> {
  if (USE_SUPABASE) {
    // TODO: Supabase query
    throw new Error('Supabase not implemented')
  }

  await delay()

  const userAssignments = assignments.filter(a => a.evaluator_id === userId)

  return userAssignments.map(a => ({
    ...a,
    evaluatee: mockUsers.find(u => u.id === a.evaluatee_id)!,
    evaluator: mockUsers.find(u => u.id === a.evaluator_id)!,
    cycle: mockCycle,
  }))
}

/**
 * Get a single assignment by ID, enriched with user & cycle details.
 */
export async function getAssignmentById(
  id: string
): Promise<AssignmentWithDetails | null> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay()

  const assignment = assignments.find(a => a.id === id)
  if (!assignment) return null

  return {
    ...assignment,
    evaluatee: mockUsers.find(u => u.id === assignment.evaluatee_id)!,
    evaluator: mockUsers.find(u => u.id === assignment.evaluator_id)!,
    cycle: mockCycle,
  }
}

/**
 * Get all questions for a given evaluation cycle.
 */
export async function getQuestions(cycleId: string): Promise<Question[]> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(150)

  return mockQuestions.filter(q => q.cycle_id === cycleId)
}

/**
 * Get existing answers for a given assignment.
 */
export async function getAnswersForAssignment(
  assignmentId: string
): Promise<Answer[]> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(150)

  return answers.filter(a => a.assignment_id === assignmentId)
}

/**
 * Save or update a single answer. Upserts by (assignment_id, question_id).
 */
export async function saveAnswer(
  assignmentId: string,
  questionId: number,
  value: number
): Promise<Answer> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(100)

  const existing = answers.find(
    a => a.assignment_id === assignmentId && a.question_id === questionId
  )

  if (existing) {
    existing.value = value
    existing.created_at = new Date().toISOString()
    return { ...existing }
  }

  const newAnswer: Answer = {
    id: `answer-${Date.now()}`,
    assignment_id: assignmentId,
    question_id: questionId,
    value,
    created_at: new Date().toISOString(),
  }
  answers.push(newAnswer)

  // Also mark assignment as in_progress if it was pending
  const assignment = assignments.find(a => a.id === assignmentId)
  if (assignment && assignment.status === 'pending') {
    assignment.status = 'in_progress'
  }

  return newAnswer
}

/**
 * Submit (complete) an evaluation. Marks assignment as completed.
 */
export async function submitEvaluation(
  assignmentId: string
): Promise<EvaluationAssignment> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(200)

  const assignment = assignments.find(a => a.id === assignmentId)
  if (!assignment) throw new Error(`Assignment ${assignmentId} not found`)

  // Verify all questions are answered
  const assignmentAnswers = answers.filter(a => a.assignment_id === assignmentId)
  if (assignmentAnswers.length < mockQuestions.length) {
    throw new Error(
      `Faltan ${mockQuestions.length - assignmentAnswers.length} preguntas por responder`
    )
  }

  assignment.status = 'completed'
  assignment.completed_at = new Date().toISOString()

  return { ...assignment }
}

/**
 * Get aggregated 360 results for a single evaluated user.
 */
export async function getResultsForUser(
  userId: string
): Promise<UserResults | null> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(400)

  const user = mockUsers.find(u => u.id === userId)
  if (!user) return null

  // All completed assignments where this user is the evaluatee
  const completedAssignments = assignments.filter(
    a => a.evaluatee_id === userId && a.status === 'completed'
  )

  if (completedAssignments.length === 0) {
    return {
      user,
      competencies: COMPETENCY_CATEGORIES.map(cat => ({
        category: cat,
        selfScore: null,
        teamScore: 0,
        bossScore: null,
        peerScore: null,
        gap: 0,
      })),
      overallSelf: null,
      overallTeam: 0,
      overallGap: 0,
    }
  }

  const competencies = computeCompetencyScores(completedAssignments)

  const selfScores = competencies.filter(c => c.selfScore !== null).map(c => c.selfScore!)
  const teamScores = competencies.map(c => c.teamScore)

  const overallSelf = selfScores.length > 0
    ? round(selfScores.reduce((a, b) => a + b, 0) / selfScores.length)
    : null
  const overallTeam = teamScores.length > 0
    ? round(teamScores.reduce((a, b) => a + b, 0) / teamScores.length)
    : 0

  return {
    user,
    competencies,
    overallSelf,
    overallTeam,
    overallGap: overallSelf !== null ? round(overallSelf - overallTeam) : 0,
  }
}

/**
 * Admin: get results for ALL users in a cycle.
 */
export async function getAllResults(
  cycleId: string
): Promise<UserResults[]> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(600)

  const cycleAssignments = assignments.filter(a => a.cycle_id === cycleId)
  const evaluateeIds = [...new Set(cycleAssignments.map(a => a.evaluatee_id))]

  const results: UserResults[] = []
  for (const uid of evaluateeIds) {
    const result = await getResultsForUser(uid)
    if (result) results.push(result)
  }

  return results
}

/**
 * Admin: get dashboard KPIs for a cycle.
 */
export async function getDashboardStats(
  cycleId: string
): Promise<DashboardStats> {
  if (USE_SUPABASE) {
    throw new Error('Supabase not implemented')
  }

  await delay(300)

  const cycleAssignments = assignments.filter(a => a.cycle_id === cycleId)
  const totalAssignments = cycleAssignments.length
  const completedAssignments = cycleAssignments.filter(
    a => a.status === 'completed'
  ).length
  const completionRate = totalAssignments > 0
    ? round((completedAssignments / totalAssignments) * 100)
    : 0

  // Compute averages across all users
  const allResults = await getAllResults(cycleId)

  const selfScores = allResults
    .filter(r => r.overallSelf !== null)
    .map(r => r.overallSelf!)
  const teamScores = allResults.map(r => r.overallTeam)
  const gaps = allResults
    .filter(r => r.overallSelf !== null)
    .map(r => r.overallGap)

  const averageScoreBySelf = selfScores.length > 0
    ? round(selfScores.reduce((a, b) => a + b, 0) / selfScores.length)
    : 0
  const averageScoreByTeam = teamScores.length > 0
    ? round(teamScores.reduce((a, b) => a + b, 0) / teamScores.length)
    : 0
  const averageGap = gaps.length > 0
    ? round(gaps.reduce((a, b) => a + b, 0) / gaps.length)
    : 0

  // Per-competency averages
  const competencyAverages = COMPETENCY_CATEGORIES.map(category => {
    const selfVals: number[] = []
    const teamVals: number[] = []
    for (const result of allResults) {
      const comp = result.competencies.find(c => c.category === category)
      if (comp) {
        if (comp.selfScore !== null) selfVals.push(comp.selfScore)
        teamVals.push(comp.teamScore)
      }
    }
    return {
      category,
      selfAvg: selfVals.length > 0
        ? round(selfVals.reduce((a, b) => a + b, 0) / selfVals.length)
        : 0,
      teamAvg: teamVals.length > 0
        ? round(teamVals.reduce((a, b) => a + b, 0) / teamVals.length)
        : 0,
    }
  })

  return {
    totalUsers: mockUsers.length,
    totalAssignments,
    completedAssignments,
    completionRate,
    averageScoreBySelf,
    averageScoreByTeam,
    averageGap,
    competencyAverages,
  }
}

/**
 * Get a user by ID.
 */
export async function getUserById(userId: string): Promise<User | null> {
  await delay(100)
  return mockUsers.find(u => u.id === userId) ?? null
}

/**
 * Get all users (admin only in production).
 */
export async function getAllUsers(): Promise<User[]> {
  await delay(200)
  return [...mockUsers]
}

// =============================================================
// Internal Helpers
// =============================================================

function computeCompetencyScores(
  completedAssignments: EvaluationAssignment[]
): CompetencyScore[] {
  return COMPETENCY_CATEGORIES.map(category => {
    const questionIds = mockQuestions
      .filter(q => q.category === category)
      .map(q => q.id)

    let selfTotal = 0
    let selfCount = 0
    let bossTotal = 0
    let bossCount = 0
    let peerTotal = 0
    let peerCount = 0

    for (const assignment of completedAssignments) {
      const assignmentAnswers = answers.filter(
        a =>
          a.assignment_id === assignment.id &&
          questionIds.includes(a.question_id)
      )

      const sum = assignmentAnswers.reduce((acc, a) => acc + a.value, 0)
      const count = assignmentAnswers.length

      if (count === 0) continue

      const avg = sum / count

      switch (assignment.type) {
        case 'self':
          selfTotal += avg
          selfCount++
          break
        case 'boss':
          bossTotal += avg
          bossCount++
          break
        case 'peer':
          peerTotal += avg
          peerCount++
          break
      }
    }

    const selfScore = selfCount > 0 ? round(selfTotal / selfCount) : null
    const bossScore = bossCount > 0 ? round(bossTotal / bossCount) : null
    const peerScore = peerCount > 0 ? round(peerTotal / peerCount) : null

    // Team score = average of boss + peer scores
    const teamParts: number[] = []
    if (bossScore !== null) teamParts.push(bossScore)
    if (peerScore !== null) teamParts.push(peerScore)
    const teamScore = teamParts.length > 0
      ? round(teamParts.reduce((a, b) => a + b, 0) / teamParts.length)
      : 0

    const gap = selfScore !== null ? round(selfScore - teamScore) : 0

    return { category, selfScore, teamScore, bossScore, peerScore, gap }
  })
}

function round(n: number, decimals = 2): number {
  const factor = Math.pow(10, decimals)
  return Math.round(n * factor) / factor
}
