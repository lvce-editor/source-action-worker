import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as SourceActionStates from '../SourceActionStates/SourceActionStates.ts'

export const render2 = (uid: number, diffResult: readonly number[]): readonly RenderCommand[] => {
  const pendingDiffs = [...new Set([...diffResult, ...Diff2.diff2(uid)])]
  const { newState, oldState } = SourceActionStates.get(uid)
  SourceActionStates.set(uid, newState, newState)
  const commands = ApplyRender.applyRender(oldState, newState, pendingDiffs)
  return commands
}
