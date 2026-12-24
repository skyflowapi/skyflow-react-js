/*
  Copyright (c) 2022 Skyflow, Inc. 
*/
import React from 'react'
import Skyflow, { CollectContainer } from 'skyflow-js'

import { useSkyflowClient } from '../../core/hook'

const useCollectContainer = (options?): CollectContainer => {
  const { skyflow } = useSkyflowClient()

  return React.useMemo(
    () => options ? skyflow?.container(Skyflow.ContainerType.COLLECT, options) as CollectContainer : skyflow?.container(Skyflow.ContainerType.COLLECT) as CollectContainer,
    [],
  )
}

export default useCollectContainer
