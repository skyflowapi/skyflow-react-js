/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import Skyflow from 'skyflow-flowvault-js'
import { adapter } from '../../src/adapter'
import { resolveElementValueMatchRules } from '@core/utils/helpers'

jest.mock('skyflow-flowvault-js', () =>
  jest.requireActual('../support/flowvault-mock').flowvaultMock(),
)

describe('flowvault adapter', () => {
  it('uses flowvault identity keys and sends skyflowId only when set', () => {
    expect(adapter.identity({ tableName: 'cards', skyflowId: 'id-1' }, 'CARD_NUMBER')).toEqual({
      tableName: 'cards',
      skyflowId: 'id-1',
    })
    expect(adapter.identity({ tableName: 'cards' }, 'FILE_INPUT')).toEqual({ tableName: 'cards' })
    expect(adapter.identityUpdateKeys).toEqual({ before: ['tableName'], after: ['skyflowId'] })
  })

  it('reads the enums from skyflow-flowvault-js', () => {
    expect(adapter.ContainerType).toBe(Skyflow.ContainerType)
    expect(adapter.ElementType).toBe(Skyflow.ElementType)
    expect(adapter.EventName).toBe(Skyflow.EventName)
  })

  it('builds the flowvault error with the rule index filled in', () => {
    expect(() =>
      resolveElementValueMatchRules(adapter, {}, [
        { type: 'ELEMENT_VALUE_MATCH_RULE', params: {} },
      ]),
    ).toThrow(/Missing 'element id' param in validations array at index 0\./)

    let thrown: unknown
    try {
      resolveElementValueMatchRules(adapter, {}, [
        { type: 'REGEX_MATCH_RULE', params: {} },
        { type: 'ELEMENT_VALUE_MATCH_RULE', params: { element: {} } },
      ])
    } catch (e) {
      thrown = e
    }
    expect(thrown).toBeInstanceOf(Skyflow.Error)
    expect((thrown as InstanceType<typeof Skyflow.Error>).error).toEqual({
      code: 400,
      description: expect.stringMatching(/Invalid 'params'.* at index 1\./),
    })
  })
})
