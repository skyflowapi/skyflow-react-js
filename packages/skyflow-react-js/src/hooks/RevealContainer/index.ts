/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { RevealContainer } from 'skyflow-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useRevealContainer = makeContainerHook<RevealContainer>(adapter, () => useSkyflowClient().skyflow, 'REVEAL') as (options?: any) => RevealContainer

export default useRevealContainer
