/*
  Copyright (c) 2022 Skyflow, Inc.
*/
// Binds @core to skyflow-js. Enum getters read Skyflow at call time.
import Skyflow from 'skyflow-js'
import type { SdkAdapter } from '@core/adapter'
import sdkDetails from '../package.json'
import type { IConfig } from './core'
import { SKYFLOW_ERROR_CODE } from './utils/errors'

export const adapter: SdkAdapter<Skyflow, IConfig> = {
  init: (config) => Skyflow.init({ ...config }),
  sdkInfo: `${sdkDetails.name}@${sdkDetails.version}`,
  get ContainerType() { return Skyflow.ContainerType },
  get ElementType() { return Skyflow.ElementType as unknown as Record<string, string> },
  get EventName() { return Skyflow.EventName },
  get ValidationRuleType() { return Skyflow.ValidationRuleType },
  errors: SKYFLOW_ERROR_CODE,
  createError: (code, args) => new Skyflow.Error(code, args, true),
  // FILE_INPUT always sends skyflowID ('' when unset); the others only when set.
  identity: (props, elementType) => (
    elementType === Skyflow.ElementType.FILE_INPUT
      ? { skyflowID: props.skyflowID || '', table: props.table }
      : { table: props.table, ...(props.skyflowID ? { skyflowID: props.skyflowID } : {}) }
  ),
  identityUpdateKeys: { before: ['table'], after: ['skyflowID'] },
  revealInput: (props) => ({ redaction: props.redaction || Skyflow.RedactionType.PLAIN_TEXT }),
  revealUpdateKeys: ['redaction'],
}
