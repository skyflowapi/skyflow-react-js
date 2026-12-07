import { CollectContainer, ComposableContainer, ValidationRule } from 'skyflow-js'
import { resolveElementValueMatchRules } from '@core/utils/helpers'
import { adapter } from '../../adapter'

export const createElementValueMatchRule = (
  container: CollectContainer | ComposableContainer,
  validations?: ValidationRule[],
) => resolveElementValueMatchRules(adapter, container, validations)
