import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { SourceActionState } from '../SourceActionState/SourceActionState.ts'

export interface Renderer {
  (oldState: SourceActionState, newState: SourceActionState): RenderCommand
}
