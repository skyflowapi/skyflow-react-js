/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import { createRevealElement } from '@core/elements/reveal'
import { adapter } from '../../adapter'
import { SkyflowRevealElementProps } from '..'

export default createRevealElement<SkyflowRevealElementProps>(adapter, { composable: false })
