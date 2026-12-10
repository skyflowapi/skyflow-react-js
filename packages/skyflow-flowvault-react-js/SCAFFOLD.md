# SK-3353: workspaces, shared core, and the FlowVault React scaffold

SK-3353 covers tasks 1–4 of the [design doc](https://skyflow.atlassian.net/wiki/spaces/SDK1/pages/3146973198/skyflow-flowvault-react-js+Design+Implementation).
File elements are now in scope for the FlowVault React SDK (the doc lists them as out of scope; it predates SK-3346).

## What is done

| # | Task | Status |
|---|---|---|
| 1 | npm workspaces; `src/`, `tests/`, `samples/` moved to `packages/skyflow-react-js` | Done. Root `package.json` is a private workspace root holding the shared dev tooling. The SDK README and CHANGELOG moved with it; the root has a short overview README, as in skyflow-js. The tarball still ships `lib/`, `LICENSE`, `README.md`, `package.json` |
| 2 | `tsup` build, Node 20 in workflows, no deep `skyflow-js/types/...` imports | Done. Both packages build ESM (`lib/index.mjs`) + CJS (`lib/index.js`) + `.d.ts`. All 30 export names match published `skyflow-react-js@2.5.5`. All five workflows use Node 20; release workflows build, bump and publish inside `packages/skyflow-react-js` |
| 3 | Root `core/` with the `@core/*` alias; Skyvault rebound to it | Done. The 97 existing tests and 60 snapshots pass with the test files unchanged |
| 4 | FlowVault package: adapter, provider, collect/reveal/composable(-reveal) hooks | Done, with 14 unit tests (provider, hooks, adapter). Builds against the published `skyflow-flowvault-js@1.0.0` |

## Layout

```
core/                           shared, bundled into each package, never published
  adapter.ts                    SdkAdapter: what each package supplies
  types.ts                      structural SDK container/element shapes
  context/                      createSkyflowProvider()
  elements/                     createCollectElement, createRevealElement, ComposableWrapper
  hooks/                        makeContainerHook, useCollectListeners, useUpdateElement,
                                useUpdateRevealElement, useErrorOverride, useMakeSkyflowStyles
  utils/                        event-emitter, registry, helpers, errors
packages/skyflow-react-js/      Skyvault: every module keeps its path, now a thin binding to @core
packages/skyflow-flowvault-react-js/
  src/adapter.ts                binds @core to skyflow-flowvault-js
  src/core/                     SkyflowElements
  src/elements/index.ts         prop types (components come in task 5)
  src/hooks/                    CollectContainer, ComposableContainer, RevealContainer,
                                ComposableRevealContainer, CollectListner, MakeSkyflowStyles
```

## Where the code differs from the design doc

- **Adapter has more fields** than the doc's sketch: `ValidationRuleType`, `errors`, `createError`, `identityUpdateKeys`, `revealInput` and `revealUpdateKeys`. Skyvault needs them to keep its behavior: a different error constructor, `redaction` on reveal, and `skyflowID` always sent for FILE_INPUT.
- **`makeContainerHook(adapter, useClient, key)`** instead of `(useClient, type)`. It looks up the container type and calls `useClient` at render time, so the existing Skyvault tests that spy on `useSkyflowClient` keep working.
- **Client is created once per `config` object**, not once ever (`[config]`, not `[]`). It still no longer re-creates on every render, and an app that passes a new config gets a new client, as before.
- **`useErrorOverride` keeps its `props` argument.** It always calls `useImperativeHandle` and only forwards for COLLECT/REVEAL elements (Skyvault called the hook conditionally).
- **Core unit tests (`core/__tests__/`) are not written yet.** `core/` is covered through the Skyvault regression suite and the FlowVault tests; Skyvault's coverage report includes `core/`.

## Behavior changes in Skyvault (for its patch release)

- `lib/` is now one bundle per format instead of one file per module. Code that imported deep paths such as `skyflow-react-js/lib/elements/...` breaks. The package root exports are unchanged.
- `main` now points at a CommonJS build; it used to point at ES module code. `module` points at the ESM build.
- `<SkyflowElements>` creates the client once per config object instead of on every render.
- ELEMENT_VALUE_MATCH_RULE: every rule is resolved, not only the first; the `validations` prop is no longer mutated; an element is dropped from the lookup when it unmounts.
- `ComposableContainer` keeps its emitter and fallback div id across renders.

## File elements (now in scope)

Planned for task 5 alongside the other collect elements, on `createCollectElement`:

- `FileInputElement`: COLLECT or COMPOSABLE container; upload with `container.uploadFiles(options)`.
- `MultiFileInputElement`: COMPOSABLE only; upload through its ref, `ref.current.uploadMultipleFiles(options)`.
- The file options are already in `ICollectElementOptions` (`allowedFileType`, `maxFileCount`, ...).

## Blockers and open questions

1. **No published `skyflow-flowvault-js` has file elements.** npm `latest` is `1.0.0`, from before SK-3346. Task 5's file elements cannot build or ship until that release; then bump `^1.0.0`.
2. **`uploadMultipleFiles` typing.** Published `1.0.0` omits it from `ComposableElement`. In SK-3346 it is `(metaData?: MetaData) => Promise<unknown>` on `ComposableElement`, while FlowVault resolves with `UploadFilesResponse` (`{ fileUploadResponse?, errorResponse? }`). The public type should be `(metaData?: MetaData) => Promise<UploadFilesResponse>`. Files upload to cloud storage through a signed URL, so there is no `returnFileMetadata` (or `stripImageMetadata` / `fileName`) option.
3. **`MULTI_FILE_INPUT` works only in a composable container.** Should the props type enforce it?
4. **Release workflows for FlowVault** (task 8): `common-release.yml`, FlowVault release and beta workflows, and excluding `flowvault-*` tags from the Skyvault beta glob.
5. **Lint baseline**: `core/` and this package are lint-clean, but the existing Skyvault `src/` has ~450 auto-fixable lint errors on `main`. CI does not run lint.
