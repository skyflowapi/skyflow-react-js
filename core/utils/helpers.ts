/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import type { SdkAdapter } from '../adapter'
import { registry } from './registry'

export interface ValidationRuleLike {
  type: string
  params?: Record<string, unknown>
}

// ELEMENT_VALUE_MATCH_RULE takes `params.element` in the JS SDKs. In React the
// app only knows the other element's `id` prop, so it passes `params.elementId`,
// and this resolves it to the element instance in the same container.
// Throws the SDK error when `elementId` is missing. Returns a new array.
export const resolveElementValueMatchRules = <T extends ValidationRuleLike>(
  adapter: SdkAdapter,
  container: object | undefined,
  validations?: T[],
): T[] | undefined => {
  if (!validations) return validations
  return validations.map((rule, index) => {
    if (rule.type !== adapter.ValidationRuleType.ELEMENT_VALUE_MATCH_RULE) return rule
    const params = rule.params
    if (params) {
      if ('element' in params && !('elementId' in params)) {
        throw adapter.createError(adapter.errors.INVALID_PARAMS_IN_ELEMENT_MATCH_RULE, [`${index}`])
      } else if (!('elementId' in params)) {
        throw adapter.createError(adapter.errors.MISSING_ELEMENTID_IN_ELEMENT_MATCH_RULE, [
          `${index}`,
        ])
      }
    }
    const element =
      container && params ? registry.get(container, String(params.elementId)) : undefined
    return element ? { ...rule, params: { ...params, element } } : rule
  })
}
