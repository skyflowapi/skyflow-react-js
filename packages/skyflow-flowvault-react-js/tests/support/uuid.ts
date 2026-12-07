/*
  Copyright (c) 2026 Skyflow, Inc.
*/
// uuid@14 is ESM-only; mapped here in jest.config.js.
import { randomUUID } from 'crypto'

export const v4 = (): string => randomUUID()
