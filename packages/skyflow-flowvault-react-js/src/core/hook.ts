/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import Skyflow, { SkyflowConfig } from 'skyflow-flowvault-js'
import { createSkyflowProvider } from '@core/context'
import { adapter } from '../adapter'

export const provider = createSkyflowProvider<Skyflow, SkyflowConfig>(adapter)

export const skyflowContext = provider.SkyflowContext

export const useSkyflowClient = (): { skyflow: Skyflow | undefined } => ({
  skyflow: React.useContext(skyflowContext),
})
