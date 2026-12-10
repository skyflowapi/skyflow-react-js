/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import React from 'react'
import { Env, LogLevel } from 'skyflow-js'
import { provider } from './hook'

export interface IConfig {
  vaultID: string
  vaultURL: string
  getBearerToken: () => Promise<string>
  options?: {
    logLevel?: LogLevel
    env?: Env
  }
}

export interface ISkyflowElements {
  children?: React.ReactNode
  config: IConfig
}

const SkyflowElements: React.FC<ISkyflowElements> = provider.SkyflowElements

export default SkyflowElements
