import type { NodeType } from '@tiptap/pm/model'
import { type EditorState, NodeSelection } from '@tiptap/pm/state'

export function canInsertNode(state: EditorState, nodeType: NodeType): boolean {
  const { selection } = state
  const { $from } = selection

  // Special handling for NodeSelection
  if (selection instanceof NodeSelection) {
    const index = $from.index()
    const parent = $from.parent

    // Can we replace the selected node with the horizontal rule?
    return parent.canReplaceWith(index, index + 1, nodeType)
  }

  // Default: check if we can insert at the current position
  let depth = $from.depth

  
  return false
}
