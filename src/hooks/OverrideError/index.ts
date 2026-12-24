import {
  SkyflowCollectElementProps,
  SkyflowCollectElementRef,
  SkyflowRenderElementProps,
  SkyflowRenderElementRef,
  SkyflowRevealElementProps,
  SkyflowRevealElementRef,
} from 'elements';
import { ForwardedRef, useImperativeHandle } from 'react';
import Skyflow, { CollectElement, RevealElement, ComposableElement } from 'skyflow-js';

const useErrorOverride = (
  element: CollectElement | ComposableElement | RevealElement | null,
  ref: ForwardedRef<SkyflowCollectElementRef | SkyflowRevealElementRef | SkyflowRenderElementRef>,
  props: SkyflowCollectElementProps | SkyflowRevealElementProps | SkyflowRenderElementProps,
) => {
  if (
    props?.container?.type == Skyflow.ContainerType.COLLECT ||
    props?.container?.type == Skyflow.ContainerType.REVEAL
  ) {
    useImperativeHandle(
      ref,
      () => ({
        setErrorOverride: (errorMessage: string) => {
          if (element && 'setErrorOverride' in element) {
            element.setErrorOverride(errorMessage)
          }
        },
      }),
      [element],
    )
  }
}

export default useErrorOverride;
