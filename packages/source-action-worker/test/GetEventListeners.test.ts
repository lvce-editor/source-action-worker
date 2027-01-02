import { expect, test } from '@jest/globals'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getEventListeners } from '../src/parts/GetEventListeners/GetEventListeners.ts'

test('getEventListeners', () => {
  const result = getEventListeners()
  expect(result.find((listener) => listener.name === DomEventListenerFunctions.HandleSourceActionClick)).toStrictEqual({
    name: DomEventListenerFunctions.HandleSourceActionClick,
    params: ['EditorSourceAction.selectItem', 'event.target.dataset.name'],
  })
})

test('prevents the default mousedown focus change on the menu', () => {
  const result = getEventListeners()
  expect(result.find((listener) => listener.name === DomEventListenerFunctions.HandleMouseDown)).toStrictEqual({
    name: DomEventListenerFunctions.HandleMouseDown,
    params: ['EditorSourceAction.handleMouseDown'],
    preventDefault: true,
  })
})
