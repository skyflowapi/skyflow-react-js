/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { CollectContainer } from 'skyflow-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useCollectContainer = makeContainerHook<CollectContainer>(adapter, () => useSkyflowClient().skyflow, 'COLLECT') as (options?: any) => CollectContainer

export default useCollectContainer
