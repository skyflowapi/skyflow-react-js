/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import type { SdkAdapter } from '../adapter'

export interface ISkyflowElementsProps<TConfig> {
  children?: React.ReactNode
  config: TConfig
}

// Builds the <SkyflowElements> provider and its context for one SDK.
export const createSkyflowProvider = <TClient, TConfig>(adapter: SdkAdapter<TClient, TConfig>) => {
  const SkyflowContext = React.createContext<TClient | undefined>(undefined)

  // Creates the client once per config object. skyflow-react-js used to create
  // it on every render of the provider.
  const useSkyflowInit = (config: TConfig): TClient =>
    React.useMemo(() => {
      localStorage.setItem('sdk_version', adapter.sdkInfo)
      return adapter.init(config)
    }, [config])

  const SkyflowElements = ({ children, config }: ISkyflowElementsProps<TConfig>) => {
    const client = useSkyflowInit(config)
    return <SkyflowContext.Provider value={client}>{children}</SkyflowContext.Provider>
  }

  return {
    SkyflowElements: React.memo(SkyflowElements),
    SkyflowContext,
    useSkyflowInit,
  }
}
