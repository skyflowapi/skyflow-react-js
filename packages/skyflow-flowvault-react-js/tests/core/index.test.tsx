/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import React from 'react'
import { render } from '@testing-library/react'
import Skyflow from 'skyflow-flowvault-js'
import SkyflowElements from '../../src/core'
import { skyflowContext } from '../../src/core/hook'
import sdkDetails from '../../package.json'

jest.mock('skyflow-flowvault-js', () =>
  jest.requireActual('../support/flowvault-mock').flowvaultMock(),
)

const config = {
  vaultID: 'v',
  vaultURL: 'https://example.invalid',
  getBearerToken: () => Promise.resolve('t'),
}

describe('<SkyflowElements />', () => {
  beforeEach(() => jest.clearAllMocks())

  it('creates the client with the config and provides it through context', () => {
    let client: unknown
    const Probe = () => {
      client = React.useContext(skyflowContext)
      return null
    }
    render(
      <SkyflowElements config={config}>
        <Probe />
      </SkyflowElements>,
    )

    expect(Skyflow.init).toHaveBeenCalledWith(config)
    expect(client).toBe((Skyflow.init as jest.Mock).mock.results[0].value)
  })

  it('creates the client once per config object, not on every render', () => {
    const Probe = () => null
    const { rerender } = render(
      <SkyflowElements config={config}>
        <Probe />
      </SkyflowElements>,
    )
    rerender(
      <SkyflowElements config={config}>
        <Probe />
        <Probe />
      </SkyflowElements>,
    )
    expect(Skyflow.init).toHaveBeenCalledTimes(1)

    rerender(
      <SkyflowElements config={{ ...config }}>
        <Probe />
      </SkyflowElements>,
    )
    expect(Skyflow.init).toHaveBeenCalledTimes(2)
  })

  it('records the SDK name and version for metrics', () => {
    render(<SkyflowElements config={config} />)
    expect(localStorage.getItem('sdk_version')).toBe(`${sdkDetails.name}@${sdkDetails.version}`)
  })
})
