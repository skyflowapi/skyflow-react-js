/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { CollectElement, ComposableElement } from 'skyflow-js'
import { useCollectListeners as coreUseCollectListeners } from '@core/hooks/collect-listeners'
import { adapter } from '../../adapter'
import { SkyflowCollectElementProps } from '../../elements'

const useCollectListeners = (props: SkyflowCollectElementProps, element: CollectElement | ComposableElement): void =>
  coreUseCollectListeners(adapter, props, element)

export default useCollectListeners
