import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { SourceActionState } from '../SourceActionState/SourceActionState.ts'
import { getSourceActionsVirtualDom } from '../GetSourceActionsVirtualDom/GetSourceActionsVirtualDom.ts'

export const renderItems = (oldState: SourceActionState, newState: SourceActionState): RenderCommand => {
  const dom: readonly VirtualDomNode[] = [...getSourceActionsVirtualDom(newState.items, newState.focusedIndex)]
  return [/* method */ 'Viewlet.setDom2', newState.uid, dom]
}
