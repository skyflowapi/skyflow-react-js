/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Binds @core to skyflow-flowvault-js. Enum getters read Skyflow at call time.
import Skyflow, { SkyflowConfig } from 'skyflow-flowvault-js'
import type { SdkAdapter } from '@core/adapter'
import sdkDetails from '../package.json'
import { SKYFLOW_ERROR_CODE } from './utils/errors'

export const adapter: SdkAdapter<Skyflow, SkyflowConfig> = {
  init: (config) => Skyflow.init({ ...config }),
  sdkInfo: `${sdkDetails.name}@${sdkDetails.version}`,
  get ContainerType() {
    return Skyflow.ContainerType
  },
  // Includes FILE_INPUT / MULTI_FILE_INPUT once skyflow-flowvault-js ships
  // file elements (SK-3346).
  get ElementType() {
    return Skyflow.ElementType as unknown as Record<string, string>
  },
  get EventName() {
    return Skyflow.EventName
  },
  get ValidationRuleType() {
    return Skyflow.ValidationRuleType
  },
  errors: SKYFLOW_ERROR_CODE,
  // flowvault's Skyflow.Error takes one { code, description } body and does not
  // fill in %s1 (skyflow-js takes (code, args, isSingular)).
  createError: (code, args) =>
    new Skyflow.Error({
      code: code.code,
      description: code.description.replace('%s1', args[0] ?? ''),
    }),
  identity: (props) => ({
    tableName: props.tableName,
    ...(props.skyflowId ? { skyflowId: props.skyflowId } : {}),
  }),
  identityUpdateKeys: { before: ['tableName'], after: ['skyflowId'] },
}
