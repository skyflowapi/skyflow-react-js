import { createErrorCodes } from '@core/utils/errors'
import sdkDetails from '../../../package.json'

export const SKYFLOW_ERROR_CODE = createErrorCodes(`React SDK v${sdkDetails.version}`)
