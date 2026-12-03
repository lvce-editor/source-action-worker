import { test, expect } from '@jest/globals'
import { getFinalDeltaY } from '../src/parts/GetFinalDeltaY/GetFinalDeltaY.ts'

test.each([
  ['when content fits in height', 100, 4, 0],
  ['when content exceeds height', 50, 4, 30],
  ['for empty items', 100, 0, 0],
  ['for a single item', 100, 1, 0],
  ['for an exact fit', 100, 5, 0],
])('getFinalDeltaY returns the expected delta %s', (_description, height, itemCount, expected) => {
  expect(getFinalDeltaY(height, 20, itemCount)).toBe(expected)
})
