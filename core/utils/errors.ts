/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { SdkErrorCodes } from '../adapter'

// `sdkLabel` prefixes every message, e.g. 'React SDK v2.5.5'.
export const createErrorCodes = (sdkLabel: string): SdkErrorCodes => ({
  COMPOSABLE_COMPONENT_NOT_PROVIDED: {
    code: 400,
    description: `${sdkLabel} Component is not wrapped inside the \`ComposableContainer\`.`,
  },
  MISSING_ELEMENTID_IN_ELEMENT_MATCH_RULE: {
    code: 400,
    description: `${sdkLabel} Validation error. Missing 'element id' param in validations array at index %s1. Specify a valid value for element id param.`,
  },
  INVALID_PARAMS_IN_ELEMENT_MATCH_RULE: {
    code: 400,
    description: `${sdkLabel} Validation error. Invalid 'params' for validation rule found in validations array at index %s1. Specify valid params for validation rule.`,
  },
})
