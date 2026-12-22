import { expect, test } from '@jest/globals'
import { create } from '../src/parts/Create/Create.ts'
import * as SourceActionStates from '../src/parts/SourceActionStates/SourceActionStates.ts'

test('create - creates and sets completion state', () => {
  const uid = 1
  const x = 100
  const y = 200
  const width = 300
  const height = 400
  const editorUid = 2
  const editorLanguageId = 'typescript'
  create(uid, x, y, width, height, editorUid, editorLanguageId)
  expect(SourceActionStates.get(uid)).toBeDefined()
})
