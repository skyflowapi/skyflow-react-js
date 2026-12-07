/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import type { SdkAdapter } from '../adapter'
import type { SdkClient } from '../types'

// Builds a container hook. The container is created once, on first render;
// later changes to `options` are ignored.
// `useClient` is called on every render rather than captured, so tests can
// replace the package's client hook.
export const makeContainerHook =
  <TContainer>(
    adapter: SdkAdapter,
    useClient: () => SdkClient | undefined,
    containerType: keyof SdkAdapter['ContainerType'],
  ) =>
  (options?: unknown): TContainer => {
    const client = useClient()
    return React.useMemo(() => {
      const type = adapter.ContainerType[containerType]
      return (options ? client?.container(type, options) : client?.container(type)) as TContainer
    }, [])
  }
