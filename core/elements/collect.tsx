/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import { v4 as uuid } from 'uuid'
import type { SdkAdapter } from '../adapter'
import { ELEMENT_CREATED } from '../constants'
import { registry } from '../utils/registry'
import { resolveElementValueMatchRules, ValidationRuleLike } from '../utils/helpers'
import { useCollectListeners, CollectListenerProps } from '../hooks/collect-listeners'
import { useUpdateElement } from '../hooks/update-element'
import { useErrorOverride, ErrorOverrideRef } from '../hooks/error-override'
import type EventEmitter from '../utils/event-emitter'
import type { SdkContainer, SdkElement } from '../types'

// Props every collect element has, whatever the SDK. The record-identity props
// (table/skyflowID or tableName/skyflowId) come from the package's own type.
export interface CollectElementPropsBase extends CollectListenerProps {
  container: SdkContainer
  column: string
  id?: string
  label?: string
  placeholder?: string
  validations?: ValidationRuleLike[]
  classes?: Record<string, unknown>
  options?: object
  // Set by <ComposableContainer>. Not for app code.
  eventEmitter?: Pick<EventEmitter, '_emit'>
}

// Builds the component for one collect element type.
//
// In a COLLECT container it renders a div and mounts the element in it. In a
// COMPOSABLE container it renders nothing and tells the enclosing
// <ComposableContainer>, which mounts the container once every child has
// created its element.
export const createCollectElement = <P extends CollectElementPropsBase>(
  adapter: SdkAdapter,
  elementTypeKey: string,
) => {
  const Element = React.forwardRef<ErrorOverrideRef, P>((props, ref) => {
    const uniqueId = React.useRef(uuid())
    const [element, setElement] = React.useState<SdkElement | null>(null)
    const elementType = adapter.ElementType[elementTypeKey]
    // An empty id falls back to the generated one, as in skyflow-react-js.
    const divId = props.id || `${elementType}-id-${uniqueId.current}`

    useErrorOverride(adapter, element, ref, props)

    React.useEffect(() => {
      try {
        const { container } = props
        const validations = resolveElementValueMatchRules(adapter, container, props.validations)
        const newElement = container.create(
          {
            ...adapter.identity(props as unknown as Record<string, unknown>, elementType),
            column: props.column,
            ...props.classes,
            placeholder: props.placeholder || '',
            label: props.label || '',
            type: elementType,
            validations: validations || [],
          },
          { ...props.options },
        ) as SdkElement
        setElement(newElement)

        if (container.type === adapter.ContainerType.COLLECT) {
          newElement.mount(`#${divId}`)
          registry.set(container, divId, newElement)
        } else if (container.type === adapter.ContainerType.COMPOSABLE) {
          if (!props.eventEmitter) {
            throw new Error(adapter.errors.COMPOSABLE_COMPONENT_NOT_PROVIDED.description)
          }
          registry.set(container, divId, newElement)
          props.eventEmitter._emit(ELEMENT_CREATED, { id: elementTypeKey })
        }
        useCollectListeners(adapter, props, newElement)
      } catch (e) {
        console.error(e)
      }
      // Forget the element on unmount, so match rules cannot point at it.
      return () => registry.delete(props.container, divId)
      // Created once. Later prop changes go through useUpdateElement.
    }, [])

    useUpdateElement(adapter, props, element)

    return props?.container?.type === adapter.ContainerType.COLLECT ? <div id={divId}></div> : <></>
  })
  Element.displayName = `SkyflowElement(${elementTypeKey})`
  return React.memo(Element)
}
