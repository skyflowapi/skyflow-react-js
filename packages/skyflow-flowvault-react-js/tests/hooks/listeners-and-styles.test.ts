/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import { renderHook } from '@testing-library/react'
import useCollectListeners from '../../src/hooks/CollectListner'
import useMakeSkyflowStyles from '../../src/hooks/MakeSkyflowStyles'

jest.mock('skyflow-flowvault-js', () =>
  jest.requireActual('../support/flowvault-mock').flowvaultMock(),
)

type Props = Parameters<typeof useCollectListeners>[0]
type Element = Parameters<typeof useCollectListeners>[1]

describe('useCollectListeners', () => {
  it('attaches only the handlers that are set, under the SDK event names', () => {
    const element = { on: jest.fn() }
    const onChange = jest.fn()
    const onReady = jest.fn()
    useCollectListeners(
      { tableName: 't', column: 'c', onChange, onReady } as unknown as Props,
      element as unknown as Element,
    )

    expect(element.on).toHaveBeenCalledTimes(2)
    expect(element.on).toHaveBeenCalledWith('CHANGE', onChange)
    expect(element.on).toHaveBeenCalledWith('READY', onReady)
  })
})

describe('useMakeSkyflowStyles', () => {
  it('returns a useStyles hook that gives back the styles', () => {
    const styles = { inputStyles: { base: { color: 'red' } } }
    const { result } = renderHook(() => useMakeSkyflowStyles(styles)())
    expect(result.current).toBe(styles)
  })
})
