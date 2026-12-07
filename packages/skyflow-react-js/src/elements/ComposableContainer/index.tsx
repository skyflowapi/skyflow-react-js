/*
  Copyright (c) 2022 Skyflow, Inc.
*/
import React, { FC } from 'react'
import Skyflow, { ComposableContainer } from 'skyflow-js'
import { ComposableWrapper } from '@core/elements/composable'

export interface IComposableContainer {
  children?: React.ReactNode
  container: ComposableContainer
  id?: string
  onSubmit?: () => void
}

const ComposableContainerComponent: FC<IComposableContainer> = (props) => (
  <ComposableWrapper {...props} submitEvent={Skyflow.EventName.SUBMIT} />
)

export default ComposableContainerComponent;
