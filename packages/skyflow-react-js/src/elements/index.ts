/*
	Copyright (c) 2022 Skyflow, Inc. 
*/


import {
  CardMetadata,
  CollectContainer,
  ComposableContainer,
  RevealContainer,
  ValidationRule as IValidationRule,
  RedactionType,
} from 'skyflow-js';

// File render elements by id, for useRenderFile. (Collect elements are kept in
// the @core registry.)
export const FileRenderElements = {};

export interface SkyflowCollectElementProps {
  container: CollectContainer | ComposableContainer
  table: string
  column: string
  id?: string
  label?: string
  placeholder?: string
  errorText?: string
  validations?: IValidationRule[] | undefined
  classes?: Record<string, unknown>
  options?: ICollectElementOptions
  onChange?: (state: unknown) => void
  onFocus?: (state: unknown) => void
  onBlur?: (state: unknown) => void
  onReady?: (state: unknown) => void
  eventEmitter?:any
  skyflowID?:string
  ref?: {current: SkyflowCollectElementRef | null};
  // TODO ref 
}

export interface SkyflowCollectElementRef {
  setErrorOverride: (errorMessage: string) => void;
}

export interface SkyflowRevealElementProps {
  container: RevealContainer
  token: string
  id?: string
  label?: string
  altText?: string
  classes?: Record<string, unknown>
  options?: IRevealOptions
  redaction?: RedactionType
  ref?: {current: SkyflowRevealElementRef | null}
}

export interface SkyflowRevealElementRef {
  setErrorOverride: (errorMessage: string) => void;
}

export interface SkyflowRenderElementProps {
  container: RevealContainer
  id: string
  altText?: string
  classes?: Record<string, unknown>
  skyflowID:string
  table: string
  column: string
  ref?: {current: SkyflowRenderElementRef | null};
}

export interface SkyflowRenderElementRef {
  setErrorOverride: (errorMessage: string) => void;
}

export interface ICollectElementOptions {
  required?: boolean
  enableCardIcon?: boolean
  format?: string
  enableCopy?: boolean
  allowedFileType?: string[]
  preserveFileName?: boolean
  cardMetadata ?: CardMetadata
  masking?: boolean
  maskingChar?: string
  blockEmptyFiles?: boolean
}

export type IRevealOptions = {
  enableCopy?: boolean;
  format?:string
}

// export type ICardMetadata = {
//   scheme?: typeof CardType[]
// }