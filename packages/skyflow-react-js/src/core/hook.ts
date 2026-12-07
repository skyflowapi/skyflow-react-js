/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import React from 'react'
import Skyflow from 'skyflow-js'
import { createSkyflowProvider } from '@core/context'
import { adapter } from '../adapter'
import type { IConfig } from '.'

export const provider = createSkyflowProvider<Skyflow, IConfig>(adapter)

export const skyflowContext = provider.SkyflowContext

const useSkyflowClient = () => {
  const skyflow = React.useContext(skyflowContext)
  return { skyflow };
}

const useSkyflowInit = provider.useSkyflowInit

export { useSkyflowClient, useSkyflowInit }
