/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import type { SdkAdapter } from '../adapter'

export interface ErrorOverrideRef {
  setErrorOverride: (errorMessage: string) => void
}

// Gives the component's ref a setErrorOverride() that forwards to the element.
// Only COLLECT and REVEAL container elements support it; for others it does
// nothing. (skyflow-react-js called useImperativeHandle only for those
// containers, which broke the rules of hooks.)
export const useErrorOverride = (
  adapter: SdkAdapter,
  element: unknown,
  ref: React.ForwardedRef<ErrorOverrideRef>,
  props: { container?: { type?: string } },
): void => {
  const type = props?.container?.type
  const supported = type === adapter.ContainerType.COLLECT || type === adapter.ContainerType.REVEAL
  React.useImperativeHandle(
    ref,
    () => ({
      setErrorOverride: (errorMessage: string) => {
        if (supported && element && typeof element === 'object' && 'setErrorOverride' in element) {
          ;(element as ErrorOverrideRef).setErrorOverride(errorMessage)
        }
      },
    }),
    [element, supported],
  )
}
