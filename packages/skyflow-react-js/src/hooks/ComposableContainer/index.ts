/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { ComposableContainer } from 'skyflow-js'
import { makeContainerHook } from '@core/hooks/container'
import { adapter } from '../../adapter'
import { useSkyflowClient } from '../../core/hook'

const useComposableContainer = makeContainerHook<ComposableContainer>(adapter, () => useSkyflowClient().skyflow, 'COMPOSABLE') as (options?: any) => ComposableContainer

export default useComposableContainer
