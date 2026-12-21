# @fishbrain/oxc-config

Prototype. Oxlint and Oxfmt configs for Fishbrain TypeScript projects. Replaces
`@fishbrain/eslint-config-base` and `@fishbrain/eslint-config-react`. See the RFC
"Move to Oxc stack for linting/formatting in Typescript".

## Usage

Install only this package:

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

## Overrides

`lintConfig` and `formatConfig` only accept the overrides the RFC allows:

| Option               | Function       | Purpose                                         |
| -------------------- | -------------- | ----------------------------------------------- |
| `ignorePatterns`     | both           | Paths to skip                                   |
| `disabledRules`      | `lintConfig`   | Rules to turn off. Add a comment that says why. |
| `internalPattern`    | `formatConfig` | Path alias prefixes for import sorting          |
| `tailwindStylesheet` | `formatConfig` | Turns on Tailwind class sorting                 |
| `astro`              | `formatConfig` | Turns on `.astro` formatting                    |

## Development

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Type-aware linting

`fishbrain-lint` sets `OXLINT_TSGOLINT_PATH` to the `tsrs-lint` binary of this package. Oxlint
only looks for `tsrs` in the project, so it does not find it in a dependency without this. To
use `oxlint-tsgolint` or another `tsrs`, set `OXLINT_TSGOLINT_PATH` yourself. It wins over the
default.

## Rule parity

The rules in `src/oxlint/rules/` come from the fully resolved rule set of
`@fishbrain/eslint-config-react` 7.3.2, with these changes:

- `@typescript-eslint/*` -> `typescript/*`. `react-hooks/*` -> `react/*`.
- `@eslint-react/*` rules with a built-in Oxlint equivalent -> `react/*`.
- `@eslint-react` leak detection and React 19 rules -> JS plugin, as `eslint-react/*`.
- `eslint-plugin-testing-library` -> JS plugin with its own `flat/react` preset, test files only.
- Dropped: `prettier/prettier` (use Oxfmt), `compat/compat`, and `@eslint-react` rules with no
  Oxlint equivalent.
- Dropped because Oxlint 1.97.0 does not have them:
  - `no-octal`: TypeScript already reports octal literals.
  - `import/no-unresolved`: TypeScript already reports unresolved imports.
  - `require-atomic-updates`: no replacement.
  - `react-hooks/config`, `react-hooks/gating`: React Compiler config rules.
- The `correctness` category is on as `error`. The rule files only list rules outside it, rules
  with options or another severity, and correctness rules that are off on purpose
  (`jsx-a11y/media-has-caption`, `react/no-render-return-value`). This adds 41 rules the ESLint
  config did not have. Repos disable them with `disabledRules` if needed.

## Tested

- `react` and `next` variants load through `extends`, and `options.typeAware` works from an
  extended config.
- Type-aware rules run through `tsrs` (e.g. `typescript/no-floating-promises`).
- `@eslint-react` and `testing-library` load as JS plugins from absolute paths.

## Open items

- The Oxc editor extension finds `oxlint` and `oxfmt`, and type-aware rules work in the editor
  (it does not get `OXLINT_TSGOLINT_PATH` from `fishbrain-lint`).
- Oxfmt finds `@astrojs/compiler-rs` as an optional dependency of this package.
