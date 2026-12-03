import type { Change } from '../Change/Change.ts'
import * as EditorWorker from '../EditorWorker/EditorWorker.ts'

const invoke = EditorWorker.invoke as (method: string, ...args: readonly unknown[]) => Promise<unknown>

export const applyEdit = async (editorUid: number, changes: readonly Change[]): Promise<void> => {
  await invoke('Editor.applyDocumentEdits', editorUid, changes)
  await EditorWorker.invoke('Editor.updateDiagnostics', editorUid)
}
