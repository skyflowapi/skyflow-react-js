/*
	Copyright (c) 2022 Skyflow, Inc.
*/
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  collectCoverage : true,
  collectCoverageFrom: [
    './src/core/*.{ts,tsx}',
    './src/elements/**/*.{ts,tsx}',
    './src/hooks/**/*.{ts,tsx}',
    './src/utils/helpers/*.{ts,tsx}',
    '<rootDir>/../../core/**/*.{ts,tsx}',
  ],
  moduleNameMapper: {
    '^@core/(.*)$': '<rootDir>/../../core/$1',
    'skyflow-react-js':
      '<rootDir>node_modules/skyflow-react-js/lib/index.js',
  },
};
