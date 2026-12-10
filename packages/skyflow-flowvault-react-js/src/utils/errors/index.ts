/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import { createErrorCodes } from '@core/utils/errors'
import sdkDetails from '../../../package.json'

export const SKYFLOW_ERROR_CODE = createErrorCodes(`FlowVault React SDK v${sdkDetails.version}`)
