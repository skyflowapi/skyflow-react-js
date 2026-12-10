/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { ComposableRevealContainer, ContainerOptions } from 'skyflow-flowvault-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useComposableRevealContainer = makeContainerHook<ComposableRevealContainer>(
  adapter,
  () => useSkyflowClient().skyflow,
  'COMPOSE_REVEAL',
) as (options: ContainerOptions) => ComposableRevealContainer

export default useComposableRevealContainer
