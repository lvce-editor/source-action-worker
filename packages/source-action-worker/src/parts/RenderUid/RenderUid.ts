import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { SourceActionState } from '../SourceActionState/SourceActionState.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderUid = (oldState: SourceActionState, newState: SourceActionState): RenderCommand => {
  const { editorUid, uid } = newState
  return [RenderMethod.SetUid, uid, editorUid]
}
