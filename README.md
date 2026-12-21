# @fishbrain/oxc-config

Oxlint and Oxfmt configs for Fishbrain TypeScript projects.

## Usage

To install:

```bash
npm install -D -E @fishbrain/oxc-config
```

Create `oxlint.config.ts`. Pick one variant: `base`, `react`, `next` or `astro`.

```ts
import { lintConfig } from '@fishbrain/oxc-config';

export default lintConfig('react', {
  ignorePatterns: ['src/generated/**'],
  disabledRules: ['typescript/no-non-null-assertion'],
});
```

Create `oxfmt.config.ts`:

```ts
import { formatConfig } from '@fishbrain/oxc-config/oxfmt';

export default formatConfig({
  internalPattern: ['~/'],
  tailwindStylesheet: './src/styles/index.css',
});
```

Add scripts to `package.json`:

```json
{
  "scripts": {
    "lint": "fishbrain-lint",
    "format": "fishbrain-format",
    "format:check": "fishbrain-format --check"
  }
}
```

`fishbrain-lint` and `fishbrain-format` run the `oxlint` and `oxfmt` versions this package depends
on. All arguments pass through.

### Overrides

`lintConfig` and `formatConfig` only accept the overrides the RFC allows:

| Option               | Function       | Purpose                                         |
| -------------------- | -------------- | ----------------------------------------------- |
| `ignorePatterns`     | both           | Paths to skip                                   |
| `disabledRules`      | `lintConfig`   | Rules to turn off. Add a comment that says why. |
| `internalPattern`    | `formatConfig` | Path alias prefixes for import sorting          |
| `tailwindStylesheet` | `formatConfig` | Turns on Tailwind class sorting                 |
| `astro`              | `formatConfig` | Turns on `.astro` formatting                    |


### Type-aware linting

`fishbrain-lint` sets `OXLINT_TSGOLINT_PATH` to the `tsrs-lint` binary of this package. Oxlint
only looks for `tsrs` in the project, so it does not find it in a dependency without this. To
use `oxlint-tsgolint` or another `tsrs`, set `OXLINT_TSGOLINT_PATH` yourself. It wins over the
default.

## Development

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

### Releasing

To release, update the version in package.json and push to main. `./github/workflows/publish.yml`
will handle the release.
