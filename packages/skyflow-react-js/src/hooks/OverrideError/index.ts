import { ForwardedRef } from 'react'
import { CollectElement, ComposableElement, RevealElement } from 'skyflow-js'
import { useErrorOverride as coreUseErrorOverride } from '@core/hooks/error-override'
import { adapter } from '../../adapter'
import {
  SkyflowCollectElementProps,
  SkyflowCollectElementRef,
  SkyflowRenderElementProps,
  SkyflowRenderElementRef,
  SkyflowRevealElementProps,
  SkyflowRevealElementRef,
} from '../../elements'

const useErrorOverride = (
  element: CollectElement | ComposableElement | RevealElement | null,
  ref: ForwardedRef<SkyflowCollectElementRef | SkyflowRevealElementRef | SkyflowRenderElementRef>,
  props: SkyflowCollectElementProps | SkyflowRevealElementProps | SkyflowRenderElementProps,
) => coreUseErrorOverride(adapter, element, ref, props)

export default useErrorOverride;
