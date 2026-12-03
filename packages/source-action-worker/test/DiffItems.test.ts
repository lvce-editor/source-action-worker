import { expect, test } from '@jest/globals'
import type { SourceActionState } from '../src/parts/SourceActionState/SourceActionState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { isEqual } from '../src/parts/DiffItems/DiffItems.ts'

test('isEqual - same items and focusedIndex', () => {
  const oldState: SourceActionState = {
    ...createDefaultState(),
    focusedIndex: 1,
    items: [
      { isFocused: false, name: 'item1' },
      { isFocused: true, name: 'item2' },
    ],
  }
  const newState: SourceActionState = {
    ...oldState,
    focusedIndex: 1,
  }

  const result = isEqual(oldState, newState)

  expect(result).toBe(true)
})

test('isEqual - different items', () => {
  const oldState: SourceActionState = {
    ...createDefaultState(),
    focusedIndex: 1,
    items: [
      { isFocused: false, name: 'item1' },
      { isFocused: true, name: 'item2' },
    ],
  }
  const newState: SourceActionState = {
    ...createDefaultState(),
    focusedIndex: 1,
    items: [
      { isFocused: false, name: 'item1' },
      { isFocused: true, name: 'item3' },
    ],
  }

  const result = isEqual(oldState, newState)

  expect(result).toBe(false)
})

test('isEqual - different focusedIndex', () => {
  const oldState: SourceActionState = {
    ...createDefaultState(),
    focusedIndex: 1,
    items: [
      { isFocused: false, name: 'item1' },
      { isFocused: true, name: 'item2' },
    ],
  }
  const newState: SourceActionState = {
    ...createDefaultState(),
    focusedIndex: 0,
    items: [
      { isFocused: false, name: 'item1' },
      { isFocused: true, name: 'item2' },
    ],
  }

  const result = isEqual(oldState, newState)

  expect(result).toBe(false)
})
