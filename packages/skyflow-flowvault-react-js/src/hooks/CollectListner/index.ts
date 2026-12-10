/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { CollectElement, ComposableElement } from 'skyflow-flowvault-js'
import { useCollectListeners as coreUseCollectListeners } from '@core/hooks/collect-listeners'
import { adapter } from '../../adapter'
import type { SkyflowCollectElementProps } from '../../elements'

const useCollectListeners = (
  props: SkyflowCollectElementProps,
  element: CollectElement | ComposableElement,
): void => coreUseCollectListeners(adapter, props, element)

export default useCollectListeners
