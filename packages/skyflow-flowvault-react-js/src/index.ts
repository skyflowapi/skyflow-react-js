/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import { ValidationRuleType } from 'skyflow-flowvault-js'

import SkyflowElements from './core'
import useCollectContainer from './hooks/CollectContainer'
import useComposableContainer from './hooks/ComposableContainer'
import useRevealContainer from './hooks/RevealContainer'
import useComposableRevealContainer from './hooks/ComposableRevealContainer'
import useCollectListeners from './hooks/CollectListner'
import useMakeSkyflowStyles from './hooks/MakeSkyflowStyles'

const { LENGTH_MATCH_RULE, REGEX_MATCH_RULE, ELEMENT_VALUE_MATCH_RULE } = ValidationRuleType

// Element components are added in the follow-up tasks; see SCAFFOLD.md.
export {
  SkyflowElements,
  useCollectContainer,
  useComposableContainer,
  useRevealContainer,
  useComposableRevealContainer,
  useCollectListeners,
  useMakeSkyflowStyles,
  LENGTH_MATCH_RULE,
  REGEX_MATCH_RULE,
  ELEMENT_VALUE_MATCH_RULE,
}
export { Env, LogLevel, CardType, UpdateType } from 'skyflow-flowvault-js'
export type { IConfig, ISkyflowElements } from './core'
export type {
  SkyflowCollectElementProps,
  SkyflowCollectElementRef,
  SkyflowRevealElementProps,
  SkyflowRevealElementRef,
  ICollectElementOptions,
} from './elements'
export type {
  CollectOptions,
  UpsertOptions,
  AdditionalFields,
  RevealOptions,
  TokenGroupRedaction,
} from 'skyflow-flowvault-js'
