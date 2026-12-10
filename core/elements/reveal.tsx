/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import { v4 as uuid } from 'uuid'
import type { SdkAdapter } from '../adapter'
import { ELEMENT_CREATED } from '../constants'
import { useUpdateRevealElement } from '../hooks/update-element'
import { useErrorOverride, ErrorOverrideRef } from '../hooks/error-override'
import type EventEmitter from '../utils/event-emitter'
import type { SdkContainer, SdkElement } from '../types'

export interface RevealElementPropsBase {
  container: SdkContainer
  token: string
  id?: string
  label?: string
  altText?: string
  classes?: Record<string, unknown>
  options?: object
  // Set by <ComposableRevealContainer>. Not for app code.
  eventEmitter?: Pick<EventEmitter, '_emit'>
}

// Builds a reveal element component. A plain one mounts itself in its own div.
// A composable one renders nothing and tells the enclosing composable reveal
// container, like a composable collect element.
export const createRevealElement = <P extends RevealElementPropsBase>(
  adapter: SdkAdapter,
  { composable }: { composable: boolean },
) => {
  const Element = React.forwardRef<ErrorOverrideRef, P>((props, ref) => {
    const uniqueId = React.useRef(uuid())
    const [element, setElement] = React.useState<SdkElement | null>(null)
    const divId = props.id || `reveal-${uniqueId.current}`

    useErrorOverride(adapter, element, ref, props)

    React.useEffect(() => {
      try {
        if (!composable) {
          const div = document.getElementById(divId)
          if (div) div.innerHTML = ''
        }
        const newElement = props.container.create(
          {
            token: props.token,
            ...props.classes,
            label: props.label || '',
            altText: props.altText || '',
            ...(adapter.revealInput
              ? adapter.revealInput(props as unknown as Record<string, unknown>)
              : {}),
          },
          { ...props.options },
        ) as SdkElement
        setElement(newElement)
        if (composable) {
          if (!props.eventEmitter) {
            throw new Error(adapter.errors.COMPOSABLE_COMPONENT_NOT_PROVIDED.description)
          }
          props.eventEmitter._emit(ELEMENT_CREATED, { id: 'REVEAL' })
        } else {
          newElement.mount(`#${divId}`)
        }
      } catch (e) {
        console.error(e)
      }
    }, [])

    React.useEffect(() => {
      if (!element) return
      if (composable) element.update({ token: props.token })
      else element.setToken?.(props.token)
    }, [props.token])

    useUpdateRevealElement(adapter, props, element)

    return composable ? <></> : <div id={divId}></div>
  })
  Element.displayName = composable ? 'SkyflowComposableRevealElement' : 'SkyflowRevealElement'
  return React.memo(Element)
}
