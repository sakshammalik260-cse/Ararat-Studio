import type { Side } from '../document/compare'
import type { EdgeKey, NodeKey, Workflow } from './workflow'

type Target = { revision: number; edge: EdgeKey; side: Side; service: NodeKey }
export type Edit = Target & (
  | { kind: 'add' | 'remove' }
  | { kind: 'replace'; previous: NodeKey }
)

// Resolve a command against the current projection before touching the YAML document.
export function planEdit(workflow: Workflow, edit: Edit) {
  if (!['add', 'remove', 'replace'].includes(edit.kind)) throw new Error('Invalid edit kind')
  const edge = workflow.edgeByKey.get(edit.edge)
  if (!edge) throw new Error('Unknown hyperedge ' + edit.edge)
  if (!workflow.serviceByKey.has(edit.service)) throw new Error('Unknown service ' + edit.service)
  if (edit.side !== 'sources' && edit.side !== 'destinations') throw new Error('Invalid membership side')

  const members = edge[edit.side]
  const existing = edit.kind === 'replace' ? edit.previous : edit.service
  const index = members.indexOf(existing)
  if (edit.kind !== 'add' && index < 0) throw new Error('Missing member ' + existing)
  if (edit.kind === 'replace' && existing === edit.service) return
  if (edit.kind === 'remove') {
    if (members.length === 1) throw new Error('Cannot remove the last member of ' + edit.side)
  } else {
    if (members.includes(edit.service)) throw new Error('Duplicate member ' + edit.service)
    const opposite = edit.side === 'sources' ? edge.destinations : edge.sources
    if (opposite.includes(edit.service)) throw new Error('Self-dependency on ' + edit.service)
  }
  return {
    edgeIndex: workflow.edges.indexOf(edge),
    nodeIndex: workflow.services.indexOf(workflow.serviceByKey.get(edit.service)!),
    index: edit.kind === 'add' ? members.length : index,
    side: edit.side,
  }
}
