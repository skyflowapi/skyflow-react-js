/*
	Copyright (c) 2026 Skyflow, Inc.
*/
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests'],
  collectCoverageFrom: ['<rootDir>/src/**/*.{ts,tsx}'],
  moduleNameMapper: {
    '^@core/(.*)$': '<rootDir>/../../core/$1',
    // uuid@14 is ESM-only, which Jest's CommonJS runtime cannot load.
    '^uuid$': '<rootDir>/tests/support/uuid.ts',
  },
};
