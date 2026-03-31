import * as XLSX from 'xlsx'
import type {
  UserResults,
  ExcelDetailRow,
  CompetencyCategory,
} from '@/types'
import {
  mockQuestions,
  mockAssignments,
  mockAnswers,
  mockUsers,
  COMPETENCY_LABELS,
} from './mockData'

export function exportResultsToExcel(results: UserResults[]): void {
  const wb = XLSX.utils.book_new()

  // Sheet 1: Resumen
  const summaryData = buildSummarySheet(results)
  const ws1 = XLSX.utils.json_to_sheet(summaryData)
  setColumnWidths(ws1, [30, 15, 25, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 10])
  XLSX.utils.book_append_sheet(wb, ws1, 'Resumen')

  // Sheet 2: Detalle
  const detailData = buildDetailSheet()
  const ws2 = XLSX.utils.json_to_sheet(detailData)
  setColumnWidths(ws2, [25, 25, 10, 25, 80, 8])
  XLSX.utils.book_append_sheet(wb, ws2, 'Detalle')

  // Sheet 3: Gaps
  const gapData = buildGapSheet(results)
  const ws3 = XLSX.utils.json_to_sheet(gapData)
  setColumnWidths(ws3, [30, 25, 12, 12, 12])
  XLSX.utils.book_append_sheet(wb, ws3, 'Gaps')

  XLSX.writeFile(wb, `Chilquinta_Resultados_${dateStamp()}.xlsx`)
}

function buildSummarySheet(results: UserResults[]) {
  return results.map(r => ({
    name: r.user.name,
    channel: r.user.channel,
    role: r.user.role,
    prospecting_self: getCompScore(r, 'prospecting', 'self'),
    prospecting_team: getCompScore(r, 'prospecting', 'team')!,
    discovery_self: getCompScore(r, 'discovery', 'self'),
    discovery_team: getCompScore(r, 'discovery', 'team')!,
    value_positioning_self: getCompScore(r, 'value_positioning', 'self'),
    value_positioning_team: getCompScore(r, 'value_positioning', 'team')!,
    objection_handling_self: getCompScore(r, 'objection_handling', 'self'),
    objection_handling_team: getCompScore(r, 'objection_handling', 'team')!,
    negotiation_closing_self: getCompScore(r, 'negotiation_closing', 'self'),
    negotiation_closing_team: getCompScore(r, 'negotiation_closing', 'team')!,
    account_management_self: getCompScore(r, 'account_management', 'self'),
    account_management_team: getCompScore(r, 'account_management', 'team')!,
    data_discipline_self: getCompScore(r, 'data_discipline', 'self'),
    data_discipline_team: getCompScore(r, 'data_discipline', 'team')!,
    voluntad_ganar_self: getCompScore(r, 'voluntad_ganar', 'self'),
    voluntad_ganar_team: getCompScore(r, 'voluntad_ganar', 'team')!,
    overall_self: r.overallSelf,
    overall_team: r.overallTeam,
    gap: r.overallGap,
  }))
}

function buildDetailSheet(): ExcelDetailRow[] {
  const rows: ExcelDetailRow[] = []

  for (const assignment of mockAssignments) {
    if (assignment.status !== 'completed') continue

    const evaluatee = mockUsers.find(u => u.id === assignment.evaluatee_id)
    const evaluator = mockUsers.find(u => u.id === assignment.evaluator_id)
    if (!evaluatee || !evaluator) continue

    const assignmentAnswers = mockAnswers.filter(
      a => a.assignment_id === assignment.id
    )

    for (const answer of assignmentAnswers) {
      const question = mockQuestions.find(q => q.id === answer.question_id)
      if (!question) continue

      rows.push({
        evaluatee: evaluatee.name,
        evaluator: evaluator.name,
        type: assignment.type,
        category: question.category,
        question: question.text,
        value: answer.value,
      })
    }
  }

  return rows
}

interface GapRow {
  Nombre: string
  Competencia: string
  'Auto-evaluación': number | null
  'Evaluación Equipo': number
  Brecha: number
}

function buildGapSheet(results: UserResults[]): GapRow[] {
  const rows: GapRow[] = []
  for (const r of results) {
    for (const comp of r.competencies) {
      rows.push({
        Nombre: r.user.name,
        Competencia: COMPETENCY_LABELS[comp.category],
        'Auto-evaluación': comp.selfScore,
        'Evaluación Equipo': comp.teamScore,
        Brecha: comp.gap,
      })
    }
  }
  return rows
}

function getCompScore(
  result: UserResults,
  category: CompetencyCategory,
  type: 'self' | 'team'
): number | null {
  const comp = result.competencies.find(c => c.category === category)
  if (!comp) return null
  return type === 'self' ? comp.selfScore : comp.teamScore
}

function setColumnWidths(ws: XLSX.WorkSheet, widths: number[]): void {
  ws['!cols'] = widths.map(w => ({ wch: w }))
}

function dateStamp(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
