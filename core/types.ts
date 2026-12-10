/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Structural shapes of the JS SDKs' containers and elements: just the members
// @core calls. Method syntax, so both SDKs' classes fit.

export type StateHandler = (state: unknown) => void

export interface SdkElement {
  mount(selector: string): void
  update(options: object): void
  on(eventName: string, handler: StateHandler): void
  setToken?(token: string): void
  setErrorOverride?(message: string): void
}

export interface SdkContainer {
  type: string
  create(input: object, options?: object): unknown
  mount?(selector: string): void
}

export interface SdkClient {
  container(type: string, options?: unknown): unknown
}
