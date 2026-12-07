/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import type { SdkAdapter } from '../adapter'
import { resolveElementValueMatchRules, ValidationRuleLike } from '../utils/helpers'

interface Updatable {
  update(options: object): void
}

// The props these hooks read. Package prop types are interfaces, so the hooks
// take `object` and read through this view.
type ElementProps = Record<string, unknown> & {
  container?: object
  validations?: ValidationRuleLike[]
  classes?: Record<string, unknown>
  options?: { cardMetadata?: { scheme?: unknown } }
}

// One effect per prop, keyed on that prop alone: the element is null on first
// render, so values it was created with are not sent again, and a change sends
// only the changed key.
const useSyncProp = (
  props: ElementProps,
  element: Updatable | null,
  value: unknown,
  build: () => object,
): void => {
  React.useEffect(() => {
    if (element && props?.container) element.update(build())
  }, [value])
}

export const useUpdateElement = (
  adapter: SdkAdapter,
  elementProps: object,
  element: Updatable | null,
): void => {
  const props = elementProps as ElementProps
  const { before, after } = adapter.identityUpdateKeys
  // The key lists are fixed per adapter, so the hook count is stable.
  before.forEach((key) => useSyncProp(props, element, props[key], () => ({ [key]: props[key] })))
  useSyncProp(props, element, props.column, () => ({ column: props.column }))
  useSyncProp(props, element, props.validations, () => ({
    validations: resolveElementValueMatchRules(adapter, props.container, props.validations),
  }))
  useSyncProp(props, element, props.label, () => ({ label: props.label }))
  useSyncProp(props, element, props.placeholder, () => ({ placeholder: props.placeholder }))
  useSyncProp(props, element, props.classes, () => ({ ...props.classes }))
  after.forEach((key) => useSyncProp(props, element, props[key], () => ({ [key]: props[key] })))
  const scheme = props.options?.cardMetadata?.scheme
  React.useEffect(() => {
    if (element && props?.container && scheme) element.update({ cardMetadata: { scheme } })
  }, [scheme])
}

export const useUpdateRevealElement = (
  adapter: SdkAdapter,
  elementProps: object,
  element: Updatable | null,
): void => {
  const props = elementProps as ElementProps
  useSyncProp(props, element, props.altText, () => ({ altText: props.altText }))
  useSyncProp(props, element, props.classes, () => ({ ...props.classes }))
  useSyncProp(props, element, props.label, () => ({ label: props.label }))
  ;(adapter.revealUpdateKeys ?? []).forEach((key) =>
    useSyncProp(props, element, props[key], () => ({ [key]: props[key] })),
  )
}
