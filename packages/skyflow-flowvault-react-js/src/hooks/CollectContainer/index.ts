/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { CollectContainer, ContainerOptions } from 'skyflow-flowvault-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useCollectContainer = makeContainerHook<CollectContainer>(
  adapter,
  () => useSkyflowClient().skyflow,
  'COLLECT',
) as (options?: ContainerOptions) => CollectContainer

export default useCollectContainer
