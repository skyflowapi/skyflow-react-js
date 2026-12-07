/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Shared code for skyflow-react-js and skyflow-flowvault-react-js. Not
// published: each package's build bundles it in through the @core/* alias.
//
// Everything in @core is built from an SdkAdapter, which each package supplies
// to bind @core to its JS SDK (skyflow-js or skyflow-flowvault-js).

export interface ErrorCode {
  code: number
  description: string
}

export interface SdkErrorCodes {
  COMPOSABLE_COMPONENT_NOT_PROVIDED: ErrorCode
  MISSING_ELEMENTID_IN_ELEMENT_MATCH_RULE: ErrorCode
  INVALID_PARAMS_IN_ELEMENT_MATCH_RULE: ErrorCode
}

// Core functions take SdkAdapter with the defaults, so any package adapter fits
// (`never` because the init parameter makes TConfig contravariant).
export interface SdkAdapter<TClient = unknown, TConfig = never> {
  // Creates the SDK client from the <SkyflowElements> config.
  init: (config: TConfig) => TClient
  // Written to localStorage 'sdk_version' before init, for SDK metrics.
  sdkInfo: string
  ContainerType: {
    COLLECT: string
    REVEAL: string
    COMPOSABLE: string
    COMPOSE_REVEAL: string
  }
  ElementType: Record<string, string>
  EventName: { CHANGE: string; FOCUS: string; BLUR: string; READY: string; SUBMIT: string }
  ValidationRuleType: { ELEMENT_VALUE_MATCH_RULE: string }
  errors: SdkErrorCodes
  // Builds the SDK error for a failed ELEMENT_VALUE_MATCH_RULE check. Each SDK
  // constructs its errors differently. `%s1` in the description is the rule index.
  createError: (code: ErrorCode, args: string[]) => Error
  // Record-identity keys, which differ per SDK: skyflow-js uses
  // `table` / `skyflowID`, skyflow-flowvault-js `tableName` / `skyflowId`.
  // `identity` builds them for create(); `identityUpdateKeys` names the props
  // that are sent to element.update() when they change.
  identity: (props: Record<string, unknown>, elementType: string) => Record<string, unknown>
  identityUpdateKeys: { before: string[]; after: string[] }
  // Reveal: extra create() input and update() keys (skyflow-js: redaction).
  revealInput?: (props: Record<string, unknown>) => Record<string, unknown>
  revealUpdateKeys?: string[]
}
