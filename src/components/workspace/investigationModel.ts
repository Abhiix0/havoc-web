export const EXAMPLE_LIMIT = 10

export const BOUNDARY_INPUTS = [9, 10, 11] as const
export type BoundaryInput = (typeof BOUNDARY_INPUTS)[number]

export type SuiteCaseResult = {
  input: BoundaryInput
  label: string
  assertion: string
  expected: boolean
  originalResult: boolean
  mutationResult: boolean
  killsMutation: boolean
}

export type InvestigationState = {
  selectedInput: BoundaryInput
  limit: number
  originalResult: boolean
  mutationResult: boolean
  hasDiscrepancy: boolean
  selectedComparisonSummary: string
  boundaryTestAdded: boolean
  suiteCases: SuiteCaseResult[]
  mutationStatus: 'survived' | 'detected'
  mutationStatusLabel: string
  findingTitle: string
  findingSummary: string
  evidenceAssertion: string
}

export function withinLimitsOriginal(value: number, max: number = EXAMPLE_LIMIT): boolean {
  return value <= max
}

export function withinLimitsMutation(value: number, max: number = EXAMPLE_LIMIT): boolean {
  return value < max
}

function describeInput(input: BoundaryInput): { label: string; assertion: string } {
  if (input === 9) {
    return {
      label: 'Interior value (9 < 10)',
      assertion: 'withinLimits(9, 10) === true',
    }
  }
  if (input === 10) {
    return {
      label: 'Boundary value (10 = 10)',
      assertion: 'withinLimits(10, 10) === true',
    }
  }
  return {
    label: 'Exterior value (11 > 10)',
    assertion: 'withinLimits(11, 10) === false',
  }
}

export function evaluateSuite(boundaryTestAdded: boolean): SuiteCaseResult[] {
  const activeInputs: BoundaryInput[] = boundaryTestAdded ? [9, 10, 11] : [9, 11]
  return activeInputs.map((input) => {
    const { label, assertion } = describeInput(input)
    const originalResult = withinLimitsOriginal(input, EXAMPLE_LIMIT)
    const mutationResult = withinLimitsMutation(input, EXAMPLE_LIMIT)
    return {
      input,
      label,
      assertion,
      expected: originalResult,
      originalResult,
      mutationResult,
      killsMutation: originalResult !== mutationResult,
    }
  })
}

export function deriveInvestigationState(
  selectedInput: BoundaryInput,
  boundaryTestAdded: boolean,
): InvestigationState {
  const originalResult = withinLimitsOriginal(selectedInput, EXAMPLE_LIMIT)
  const mutationResult = withinLimitsMutation(selectedInput, EXAMPLE_LIMIT)
  const hasDiscrepancy = originalResult !== mutationResult
  const suiteCases = evaluateSuite(boundaryTestAdded)
  const mutationDetected = suiteCases.some((testCase) => testCase.killsMutation)

  let selectedComparisonSummary: string
  if (hasDiscrepancy) {
    selectedComparisonSummary =
      'Discrepancy exposed: original returns true for 10 <= 10, while mutation returns false for 10 < 10.'
  } else if (selectedInput === 9) {
    selectedComparisonSummary =
      'Both implementations return true for 9. This interior case does not expose the boundary gap.'
  } else {
    selectedComparisonSummary =
      'Both implementations return false for 11. This exterior case does not expose the boundary gap.'
  }

  return {
    selectedInput,
    limit: EXAMPLE_LIMIT,
    originalResult,
    mutationResult,
    hasDiscrepancy,
    selectedComparisonSummary,
    boundaryTestAdded,
    suiteCases,
    mutationStatus: mutationDetected ? 'detected' : 'survived',
    mutationStatusLabel: mutationDetected ? 'Mutation detected' : 'Mutation survived',
    findingTitle: mutationDetected ? 'Equality boundary covered' : 'Equality boundary untested',
    findingSummary: mutationDetected
      ? 'Added test withinLimits(10, 10) === true detects the mutated < operator.'
      : 'Existing tests check 9 and 11, but miss 10 (value == max).',
    evidenceAssertion: 'expect(withinLimits(10, 10)).toBe(true)',
  }
}
