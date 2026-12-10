/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Stand-in for skyflow-flowvault-js: the real SDK creates iframes.
export class MockSkyflowError extends Error {
  error: { code: unknown; description: string }

  constructor(body: { code: unknown; description: string }) {
    super(body.description)
    this.error = body
  }
}

export const flowvaultMock = () => {
  const ContainerType = {
    COLLECT: 'COLLECT',
    REVEAL: 'REVEAL',
    COMPOSABLE: 'COMPOSABLE',
    COMPOSE_REVEAL: 'COMPOSABLE_REVEAL',
  }
  const EventName = {
    CHANGE: 'CHANGE',
    READY: 'READY',
    FOCUS: 'FOCUS',
    BLUR: 'BLUR',
    SUBMIT: 'SUBMIT',
  }
  const ValidationRuleType = {
    REGEX_MATCH_RULE: 'REGEX_MATCH_RULE',
    LENGTH_MATCH_RULE: 'LENGTH_MATCH_RULE',
    ELEMENT_VALUE_MATCH_RULE: 'ELEMENT_VALUE_MATCH_RULE',
  }
  const ElementType = { CARD_NUMBER: 'CARD_NUMBER', FILE_INPUT: 'FILE_INPUT' }
  const Skyflow = {
    init: jest.fn(() => ({
      container: jest.fn((type: string, options?: unknown) => ({ type, options })),
    })),
    ContainerType,
    EventName,
    ValidationRuleType,
    ElementType,
    Error: MockSkyflowError,
  }
  return {
    __esModule: true,
    default: Skyflow,
    ContainerType,
    EventName,
    ValidationRuleType,
    LogLevel: { ERROR: 'ERROR' },
    Env: { PROD: 'PROD' },
    CardType: { VISA: 'VISA' },
    UpdateType: { UPDATE: 'UPDATE', REPLACE: 'REPLACE' },
  }
}
