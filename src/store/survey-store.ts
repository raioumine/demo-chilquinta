'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import React from 'react'
import type { AssignmentWithDetails, Question } from '@/types'
import {
  getAssignmentById,
  getQuestions,
  getAnswersForAssignment,
  saveAnswer as serviceSaveAnswer,
  submitEvaluation as serviceSubmitEvaluation,
} from '@/services/evaluationService'

// =============================================================
// Survey types
// =============================================================
interface SurveyState {
  assignment: AssignmentWithDetails | null
  questions: Question[]
  /** Map of questionId -> selected value (1-5) */
  answersMap: Record<number, number>
  currentIndex: number
  isLoading: boolean
  isSaving: boolean
  isSubmitting: boolean
  error: string | null
  isCompleted: boolean
}

interface SurveyContextValue extends SurveyState {
  /** Load an assignment and its questions + existing answers */
  loadAssignment: (assignmentId: string) => Promise<void>
  /** Set answer for current question */
  setAnswer: (questionId: number, value: number) => void
  /** Save current answer to backend */
  saveCurrentAnswer: (questionId: number, value: number) => Promise<void>
  /** Navigate to a specific question index */
  goToQuestion: (index: number) => void
  /** Go to next question */
  next: () => void
  /** Go to previous question */
  prev: () => void
  /** Submit the entire evaluation */
  submit: () => Promise<void>
  /** Reset the survey state */
  reset: () => void
  /** Progress percentage (0–100) */
  progress: number
  /** Total number of questions */
  totalQuestions: number
  /** Number of answered questions */
  answeredCount: number
  /** Current question (or null) */
  currentQuestion: Question | null
}

// =============================================================
// Initial state
// =============================================================
const initialState: SurveyState = {
  assignment: null,
  questions: [],
  answersMap: {},
  currentIndex: 0,
  isLoading: false,
  isSaving: false,
  isSubmitting: false,
  error: null,
  isCompleted: false,
}

// =============================================================
// Context
// =============================================================
const SurveyContext = createContext<SurveyContextValue | null>(null)

// =============================================================
// Provider
// =============================================================
interface SurveyProviderProps {
  children: ReactNode
}

export function SurveyProvider({ children }: SurveyProviderProps) {
  const [state, setState] = useState<SurveyState>({ ...initialState })

  const loadAssignment = useCallback(async (assignmentId: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))

    try {
      const [assignment, questions] = await Promise.all([
        getAssignmentById(assignmentId),
        // We use the cycle from the assignment, but load questions in parallel
        getAssignmentById(assignmentId).then(a =>
          a ? getQuestions(a.cycle_id) : []
        ),
      ])

      if (!assignment) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: 'Evaluación no encontrada',
        }))
        return
      }

      // Load existing answers (for resuming in-progress evaluations)
      const existingAnswers = await getAnswersForAssignment(assignmentId)
      const answersMap: Record<number, number> = {}
      for (const ans of existingAnswers) {
        answersMap[ans.question_id] = ans.value
      }

      setState({
        assignment,
        questions,
        answersMap,
        currentIndex: 0,
        isLoading: false,
        isSaving: false,
        isSubmitting: false,
        error: null,
        isCompleted: assignment.status === 'completed',
      })
    } catch (err) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Error al cargar la evaluación',
      }))
    }
  }, [])

  const setAnswer = useCallback((questionId: number, value: number) => {
    setState(prev => ({
      ...prev,
      answersMap: { ...prev.answersMap, [questionId]: value },
    }))
  }, [])

  const saveCurrentAnswer = useCallback(
    async (questionId: number, value: number) => {
      setState(prev => ({ ...prev, isSaving: true }))

      try {
        const assignmentId = state.assignment?.id
        if (!assignmentId) throw new Error('No assignment loaded')

        await serviceSaveAnswer(assignmentId, questionId, value)

        setState(prev => ({
          ...prev,
          isSaving: false,
          answersMap: { ...prev.answersMap, [questionId]: value },
        }))
      } catch (err) {
        setState(prev => ({
          ...prev,
          isSaving: false,
          error: err instanceof Error ? err.message : 'Error al guardar',
        }))
      }
    },
    [state.assignment?.id]
  )

  const goToQuestion = useCallback((index: number) => {
    setState(prev => {
      const clamped = Math.max(0, Math.min(index, prev.questions.length - 1))
      return { ...prev, currentIndex: clamped }
    })
  }, [])

  const next = useCallback(() => {
    setState(prev => {
      if (prev.currentIndex >= prev.questions.length - 1) return prev
      return { ...prev, currentIndex: prev.currentIndex + 1 }
    })
  }, [])

  const prev = useCallback(() => {
    setState(prev => {
      if (prev.currentIndex <= 0) return prev
      return { ...prev, currentIndex: prev.currentIndex - 1 }
    })
  }, [])

  const submit = useCallback(async () => {
    setState(prev => ({ ...prev, isSubmitting: true, error: null }))

    try {
      const assignmentId = state.assignment?.id
      if (!assignmentId) throw new Error('No assignment loaded')

      // Save all unsaved answers first
      for (const question of state.questions) {
        const value = state.answersMap[question.id]
        if (value !== undefined) {
          await serviceSaveAnswer(assignmentId, question.id, value)
        }
      }

      await serviceSubmitEvaluation(assignmentId)

      setState(prev => ({
        ...prev,
        isSubmitting: false,
        isCompleted: true,
      }))
    } catch (err) {
      setState(prev => ({
        ...prev,
        isSubmitting: false,
        error: err instanceof Error ? err.message : 'Error al enviar la evaluación',
      }))
    }
  }, [state.assignment?.id, state.questions, state.answersMap])

  const reset = useCallback(() => {
    setState({ ...initialState })
  }, [])

  const value = useMemo<SurveyContextValue>(() => {
    const totalQuestions = state.questions.length
    const answeredCount = Object.keys(state.answersMap).length
    const progress = totalQuestions > 0
      ? Math.round((answeredCount / totalQuestions) * 100)
      : 0
    const currentQuestion = state.questions[state.currentIndex] ?? null

    return {
      ...state,
      loadAssignment,
      setAnswer,
      saveCurrentAnswer,
      goToQuestion,
      next,
      prev,
      submit,
      reset,
      progress,
      totalQuestions,
      answeredCount,
      currentQuestion,
    }
  }, [
    state,
    loadAssignment,
    setAnswer,
    saveCurrentAnswer,
    goToQuestion,
    next,
    prev,
    submit,
    reset,
  ])

  return React.createElement(SurveyContext.Provider, { value }, children)
}

// =============================================================
// Hook
// =============================================================
export function useSurvey(): SurveyContextValue {
  const ctx = useContext(SurveyContext)
  if (!ctx) {
    throw new Error('useSurvey must be used within a SurveyProvider')
  }
  return ctx
}
