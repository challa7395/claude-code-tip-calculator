export const LIMITS = {
  bill:   { max: 100_000 },
  tip:    { max: 100 },
  people: { min: 2, max: 50 },
} as const
