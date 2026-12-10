/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { createCollectElement } from '@core/elements/collect'
import { adapter } from '../../adapter'
import { SkyflowCollectElementProps } from '..'

export default createCollectElement<SkyflowCollectElementProps>(adapter, 'EXPIRATION_MONTH')
