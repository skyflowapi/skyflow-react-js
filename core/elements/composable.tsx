/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import { v4 as uuid } from 'uuid'
import { ELEMENT_CREATED } from '../constants'
import EventEmitter from '../utils/event-emitter'

export interface ComposableWrapperProps {
  children?: React.ReactNode
  container: {
    mount: (selector: string) => void
    on: (eventName: string, handler: () => void) => void
  }
  id?: string
  onSubmit?: () => void
  // The SDK SUBMIT event name; required with onSubmit.
  submitEvent?: string
}

// Serves both <ComposableContainer> and <ComposableRevealContainer>. Each child
// element emits ELEMENT_CREATED from its mount effect; once every child has,
// this mounts the container. The emitter and the fallback div id are kept
// across renders (skyflow-react-js recreated both on every render).
export const ComposableWrapper = ({
  children,
  container,
  id,
  onSubmit,
  submitEvent,
}: ComposableWrapperProps) => {
  const uniqueId = React.useRef(uuid())
  const divId = id || `COMPOSABLE_CONTAINER-id-${uniqueId.current}`
  const [createdCount, setCreatedCount] = React.useState(0)
  // Must exist before the children's effects run, which happens before this
  // component's own effects.
  const [emitter] = React.useState(() => {
    const e = new EventEmitter()
    e.on(ELEMENT_CREATED, () => setCreatedCount((count) => count + 1))
    return e
  })

  React.useEffect(() => {
    try {
      if (createdCount === React.Children.count(children)) {
        container.mount(`#${divId}`)
        if (onSubmit && submitEvent) container.on(submitEvent, onSubmit)
      }
    } catch (e) {
      console.error(e)
    }
  }, [createdCount])

  return (
    <div id={divId} style={{ width: 'inherit', height: '100%' }}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { eventEmitter: emitter } as Partial<unknown>)
          : child,
      )}
    </div>
  )
}
