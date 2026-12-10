/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// Prop types for the element components. The components themselves come in
// the follow-up tasks (collect, reveal, composable reveal, file elements).
import type {
  CardMetadata,
  CollectContainer,
  ComposableContainer,
  ComposableRevealContainer,
  RevealContainer,
  ValidationRule,
} from 'skyflow-flowvault-js'

// Same as skyflow-react-js apart from the identity keys: `tableName` /
// `skyflowId` instead of `table` / `skyflowID`.
export interface SkyflowCollectElementProps {
  container: CollectContainer | ComposableContainer
  tableName: string
  column: string
  skyflowId?: string
  id?: string
  label?: string
  placeholder?: string
  validations?: ValidationRule[]
  classes?: Record<string, unknown>
  options?: ICollectElementOptions
  onChange?: (state: unknown) => void
  onFocus?: (state: unknown) => void
  onBlur?: (state: unknown) => void
  onReady?: (state: unknown) => void
}

export interface SkyflowCollectElementRef {
  setErrorOverride: (errorMessage: string) => void
}

export interface ICollectElementOptions {
  required?: boolean
  enableCardIcon?: boolean
  format?: string
  enableCopy?: boolean
  cardMetadata?: CardMetadata
  masking?: boolean
  maskingChar?: string
  // FlowVault only.
  returnMockValue?: boolean
  // File elements (FILE_INPUT, MULTI_FILE_INPUT). Need a skyflow-flowvault-js
  // release with file elements (SK-3346). Files go to cloud storage through a
  // signed URL, not through Skyflow, so the skyflow-js options returnFileMetadata,
  // stripImageMetadata and fileName do not apply.
  allowedFileType?: string[]
  blockEmptyFiles?: boolean
  preserveFileName?: boolean
  maxFileSize?: number
  maxFileCount?: number
}

// Token only: no redaction prop. Redaction is set per token group through
// container.reveal({ tokenGroupRedactions }).
export interface SkyflowRevealElementProps {
  container: RevealContainer | ComposableRevealContainer
  token: string
  id?: string
  label?: string
  altText?: string
  classes?: Record<string, unknown>
  options?: { enableCopy?: boolean; format?: string }
}

export interface SkyflowRevealElementRef {
  setErrorOverride: (errorMessage: string) => void
}
