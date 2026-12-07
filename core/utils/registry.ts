/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Collect elements created by the React components, per container, keyed by
// their div id (the `id` prop when set). ELEMENT_VALUE_MATCH_RULE looks up the
// element its `params.elementId` names here. A WeakMap, so a container's
// entries go away with the container.
const byContainer = new WeakMap<object, Map<string, unknown>>()

export const registry = {
  set(container: object, id: string, element: unknown): void {
    let elements = byContainer.get(container)
    if (!elements) {
      elements = new Map()
      byContainer.set(container, elements)
    }
    elements.set(id, element)
  },
  get(container: object, id: string): unknown {
    return byContainer.get(container)?.get(id)
  },
  delete(container: object, id: string): void {
    byContainer.get(container)?.delete(id)
  },
}
