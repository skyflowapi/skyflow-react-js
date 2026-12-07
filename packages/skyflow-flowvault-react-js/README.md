# skyflow-flowvault-react-js

React components and hooks for [skyflow-flowvault-js](https://github.com/skyflowapi/skyflow-js/tree/main/packages/skyflow-flowvault-js).

> **Status: in development (SK-3353).** Not published. The provider and container hooks are in place; the element components come in the follow-up tasks. See [SCAFFOLD.md](./SCAFFOLD.md).

## Usage (available so far)

```tsx
import {
  SkyflowElements,
  useCollectContainer,
  useComposableRevealContainer,
  Env,
  LogLevel,
} from 'skyflow-flowvault-react-js'

const config = {
  vaultID: '<VAULT_ID>',
  vaultURL: '<VAULT_URL>',
  getBearerToken: () => fetch('/token').then((r) => r.text()),
  options: { env: Env.PROD, logLevel: LogLevel.ERROR },
}

const Checkout = () => {
  const collect = useCollectContainer()
  const reveal = useComposableRevealContainer({ layout: [2] })
  // Element components (CardNumberElement, FileInputElement, ...) come next.
  return null
}

export const App = () => (
  <SkyflowElements config={config}>
    <Checkout />
  </SkyflowElements>
)
```

Props use FlowVault naming: `tableName` and `skyflowId` (skyflow-react-js uses `table` and `skyflowID`).

## Development

From the repo root:

```sh
npm install
npm run build -w skyflow-flowvault-react-js
npm test -w skyflow-flowvault-react-js
```

Shared code lives in the repo's root `core/` and is bundled in by `tsup` through the `@core/*` alias.
