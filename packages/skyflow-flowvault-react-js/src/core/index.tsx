/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import type { SkyflowConfig } from 'skyflow-flowvault-js'
import { provider } from './hook'

export type IConfig = SkyflowConfig

export interface ISkyflowElements {
  children?: React.ReactNode
  config: IConfig
}

const SkyflowElements: React.FC<ISkyflowElements> = provider.SkyflowElements

export default SkyflowElements
