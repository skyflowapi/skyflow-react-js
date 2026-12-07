/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import { renderHook } from '@testing-library/react'
import Skyflow from 'skyflow-flowvault-js'
import SkyflowElements from '../../src/core'
import useCollectContainer from '../../src/hooks/CollectContainer'
import useComposableContainer from '../../src/hooks/ComposableContainer'
import useRevealContainer from '../../src/hooks/RevealContainer'
import useComposableRevealContainer from '../../src/hooks/ComposableRevealContainer'

jest.mock('skyflow-flowvault-js', () =>
  jest.requireActual('../support/flowvault-mock').flowvaultMock(),
)

const config = {
  vaultID: 'v',
  vaultURL: 'https://example.invalid',
  getBearerToken: () => Promise.resolve('t'),
}
const wrapper = ({ children }: { children?: React.ReactNode }) => (
  <SkyflowElements config={config}>{children}</SkyflowElements>
)

describe('container hooks', () => {
  it.each([
    ['useCollectContainer', () => useCollectContainer(), 'COLLECT', undefined],
    [
      'useComposableContainer',
      () => useComposableContainer({ layout: [1] }),
      'COMPOSABLE',
      { layout: [1] },
    ],
    ['useRevealContainer', () => useRevealContainer(), 'REVEAL', undefined],
    [
      'useComposableRevealContainer',
      () => useComposableRevealContainer({ layout: [2] }),
      'COMPOSABLE_REVEAL',
      { layout: [2] },
    ],
  ])('%s creates a %s container', (_name, hook, type, options) => {
    const { result } = renderHook(hook as () => unknown, { wrapper })
    expect(result.current).toEqual({ type, options })
  })

  it('creates the container once and keeps it across renders', () => {
    const { result, rerender } = renderHook(() => useCollectContainer(), { wrapper })
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
    const { results } = (Skyflow.init as jest.Mock).mock
    const client = results[results.length - 1].value
    expect(client.container).toHaveBeenCalledTimes(1)
  })

  it('returns undefined outside <SkyflowElements>, like skyflow-react-js', () => {
    const { result } = renderHook(() => useCollectContainer())
    expect(result.current).toBeUndefined()
  })
})
