import { RevealElement } from 'skyflow-js'
import { useUpdateRevealElement as coreUseUpdateRevealElement } from '@core/hooks/update-element'
import { adapter } from '../../adapter'
import { SkyflowRevealElementProps } from '../../elements'

const useUpdateRevealElement = (
  props: SkyflowRevealElementProps,
  element: RevealElement | null,
): void => coreUseUpdateRevealElement(adapter, props, element)

export default useUpdateRevealElement
