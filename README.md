# skyflow-react-js

Skyflow's React SDKs: React components and hooks over Skyflow's JavaScript SDKs, for collecting and revealing sensitive data with secure iframe elements.

| Package | npm | Wraps |
|---|---|---|
| [skyflow-react-js](packages/skyflow-react-js) | [![npm](https://img.shields.io/npm/v/skyflow-react-js.svg)](https://www.npmjs.com/package/skyflow-react-js) | [skyflow-js](https://github.com/skyflowapi/skyflow-js) |
| [skyflow-flowvault-react-js](packages/skyflow-flowvault-react-js) | not yet published | [skyflow-flowvault-js](https://github.com/skyflowapi/skyflow-js/tree/main/packages/skyflow-flowvault-js) |

See each package's README for installation and usage.

## Repository layout

```
core/                              shared code, bundled into each package (never published)
packages/skyflow-react-js/         the Skyflow React SDK
packages/skyflow-flowvault-react-js/  the Skyflow FlowVault React SDK
```

`core/` is imported through the `@core/*` alias (`tsconfig.base.json`). Each package builds with `tsup`, which bundles `core/` into its `lib/`.

## Development

Requires Node 18.14 or later (npm workspaces, Jest 30).

```sh
npm install
npm run build      # all packages
npm test           # all packages
npm run lint
npm run spellcheck
```

Run one package with `-w`, for example `npm test -w skyflow-flowvault-react-js`.
