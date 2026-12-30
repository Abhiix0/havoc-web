import { describe, expect, it } from 'vitest'
import {
  deriveInvestigationState,
  evaluateSuite,
  withinLimitsMutation,
  withinLimitsOriginal,
} from './investigationModel'

describe('investigationModel', () => {
  it('computes deterministic original and mutated boundary behavior', () => {
    expect(withinLimitsOriginal(9, 10)).toBe(true)
    expect(withinLimitsMutation(9, 10)).toBe(true)

    expect(withinLimitsOriginal(10, 10)).toBe(true)
    expect(withinLimitsMutation(10, 10)).toBe(false)

    expect(withinLimitsOriginal(11, 10)).toBe(false)
    expect(withinLimitsMutation(11, 10)).toBe(false)
  })

  it('allows the mutation to survive with the initial two-test suite', () => {
    const initial = deriveInvestigationState(10, false)
    expect(initial.suiteCases.map((c) => c.input)).toEqual([9, 11])
    expect(initial.mutationStatus).toBe('survived')
    expect(initial.findingTitle).toBe('Equality boundary untested')
    expect(initial.hasDiscrepancy).toBe(true)
  })

  it('detects the mutation when the equality boundary test is added and restores on reset', () => {
    const covered = deriveInvestigationState(10, true)
    expect(covered.suiteCases.map((c) => c.input)).toEqual([9, 10, 11])
    expect(covered.mutationStatus).toBe('detected')
    expect(covered.findingTitle).toBe('Equality boundary covered')

    const reset = deriveInvestigationState(10, false)
    expect(reset.suiteCases.map((c) => c.input)).toEqual([9, 11])
    expect(reset.mutationStatus).toBe('survived')
    expect(reset.findingTitle).toBe('Equality boundary untested')
  })

  it('does not clear the uncovered finding when selecting 9 or 11', () => {
    const case9 = deriveInvestigationState(9, false)
    expect(case9.originalResult).toBe(true)
    expect(case9.mutationResult).toBe(true)
    expect(case9.hasDiscrepancy).toBe(false)
    expect(case9.mutationStatus).toBe('survived')
    expect(case9.findingTitle).toBe('Equality boundary untested')

    const case11 = deriveInvestigationState(11, false)
    expect(case11.originalResult).toBe(false)
    expect(case11.mutationResult).toBe(false)
    expect(case11.hasDiscrepancy).toBe(false)
    expect(case11.mutationStatus).toBe('survived')
    expect(evaluateSuite(false)).toHaveLength(2)
  })
})
