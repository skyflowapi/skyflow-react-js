import { CollectElement, ComposableElement } from 'skyflow-js'
import { useUpdateElement as coreUseUpdateElement } from '@core/hooks/update-element'
import { adapter } from '../../adapter'
import { ICollectElementOptions, SkyflowCollectElementProps } from '../../elements'

const useUpdateElement = (
  props: SkyflowCollectElementProps & ICollectElementOptions,
  element: CollectElement | ComposableElement | null,
): void => coreUseUpdateElement(adapter, props, element)

export default useUpdateElement
