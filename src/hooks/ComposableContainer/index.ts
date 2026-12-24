/*
	Copyright (c) 2022 Skyflow, Inc. 
*/
import React from 'react'
import Skyflow, { ComposableContainer } from 'skyflow-js'

import { useSkyflowClient } from '../../core/hook'

const useComposableContainer = (options) => {
  const { skyflow } = useSkyflowClient()
  return React.useMemo(
    () => skyflow?.container(Skyflow.ContainerType.COMPOSABLE, options) as ComposableContainer,
    [],
  )
}

export default useComposableContainer;
