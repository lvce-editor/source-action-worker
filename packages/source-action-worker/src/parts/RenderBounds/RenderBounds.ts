import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { SourceActionState } from '../SourceActionState/SourceActionState.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderBounds = (oldState: SourceActionState, newState: SourceActionState): RenderCommand => {
  const { height, uid, width, x, y } = newState
  return [RenderMethod.SetBounds, uid, x, y, width, height]
}
