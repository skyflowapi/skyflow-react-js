/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { SdkAdapter } from '../adapter'
import type { StateHandler } from '../types'

export interface CollectListenerProps {
  onChange?: StateHandler
  onFocus?: StateHandler
  onBlur?: StateHandler
  onReady?: StateHandler
}

interface Listenable {
  on(eventName: string, handler: StateHandler): void
}

// Not a React hook despite the name (kept from skyflow-react-js, which exports
// it): it attaches the event props once, from the element's mount effect.
export const useCollectListeners = (
  adapter: SdkAdapter,
  props: CollectListenerProps,
  element: Listenable,
): void => {
  if (props.onChange) element.on(adapter.EventName.CHANGE, props.onChange)
  if (props.onBlur) element.on(adapter.EventName.BLUR, props.onBlur)
  if (props.onFocus) element.on(adapter.EventName.FOCUS, props.onFocus)
  if (props.onReady) element.on(adapter.EventName.READY, props.onReady)
}
