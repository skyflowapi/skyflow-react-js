/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { ComposableContainer, ContainerOptions } from 'skyflow-flowvault-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useComposableContainer = makeContainerHook<ComposableContainer>(
  adapter,
  () => useSkyflowClient().skyflow,
  'COMPOSABLE',
) as (options: ContainerOptions) => ComposableContainer

export default useComposableContainer
