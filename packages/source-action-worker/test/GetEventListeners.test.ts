import { expect, test } from '@jest/globals'
import { getEventListeners } from '../src/parts/GetEventListeners/GetEventListeners.ts'

test('getEventListeners', () => {
  const result = getEventListeners()
  expect(result[0]).toStrictEqual({
    name: 'handleSourceActionClick',
    params: ['EditorSourceAction.selectItem', 'event.target.dataset.name'],
  })
})

test('prevents the default mousedown focus change on the menu', () => {
  const result = getEventListeners()
  expect(result).toContainEqual({
    name: 'handleMouseDown',
    params: ['EditorSourceAction.handleMouseDown'],
    preventDefault: true,
  })
})
