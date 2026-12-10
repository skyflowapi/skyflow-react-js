/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { RevealContainer, ContainerOptions } from 'skyflow-flowvault-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useRevealContainer = makeContainerHook<RevealContainer>(
  adapter,
  () => useSkyflowClient().skyflow,
  'REVEAL',
) as (options?: ContainerOptions) => RevealContainer

export default useRevealContainer
