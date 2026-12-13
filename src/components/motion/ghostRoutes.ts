export const poses = ['curious', 'skeptical', 'detective', 'symbol', 'heroic', 'farewell'] as const

// Each pair describes the release and arrival tangents relative to the measured anchors.
export const routes = [
  { release: .11, settle: .17, exit: 100, entry: 52, lift: 110, angle: 14, change: [.34, .83] },
  { release: .17, settle: .14, exit: -48, entry: 85, lift: 65, angle: -9, change: [.35, .8] },
  { release: .09, settle: .23, exit: 30, entry: -28, lift: 115, angle: 8, change: [.22, .75] },
  { release: .14, settle: .16, exit: 54, entry: 28, lift: 140, angle: -12, change: [.12, .69] },
  { release: .19, settle: .12, exit: -42, entry: 48, lift: 72, angle: 7, change: [.61, .96] },
] as const

export const clamp = (value: number) => Math.max(0, Math.min(1, value))
export const mix = (from: number, to: number, progress: number) => from + (to - from) * progress
export const smooth = (progress: number) => progress * progress * (3 - 2 * progress)
export function windowProgress(progress: number, start: number, end: number) {
  return smooth(clamp((progress - start) / (end - start)))
}

export function curve(from: number, first: number, second: number, to: number, progress: number) {
  const inverse = 1 - progress
  return inverse ** 3 * from + 3 * inverse ** 2 * progress * first
    + 3 * inverse * progress ** 2 * second + progress ** 3 * to
}
