/*
  Copyright (c) 2026 Skyflow, Inc.
*/
import { defineConfig } from 'tsup';

// Bundles ../../core (through the @core/* alias) into lib/. Dependencies and
// peer dependencies in package.json stay external.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  outDir: 'lib',
  target: 'es2015',
  tsconfig: 'tsconfig.json',
  clean: true,
  sourcemap: true,
});
