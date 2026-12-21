import type { OxlintConfig } from 'oxlint';

import { astro } from './oxlint/astro.ts';
import { base, JS_FILES } from './oxlint/base.ts';
import { next } from './oxlint/next.ts';
import { react } from './oxlint/react.ts';

const variants = { base, react, next, astro } satisfies Record<string, OxlintConfig>;

export type Variant = keyof typeof variants;

export interface LintOverrides {
  ignorePatterns?: string[];
  disabledRules?: string[];
}

export const lintConfig = (
  variant: Variant,
  { ignorePatterns = [], disabledRules = [] }: LintOverrides = {},
): OxlintConfig => ({
  extends: [variants[variant]],
  plugins: variants[variant].plugins,
  ignorePatterns: [...JS_FILES, ...ignorePatterns],
  rules: Object.fromEntries(disabledRules.map(rule => [rule, 'off'])),
});
