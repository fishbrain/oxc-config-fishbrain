import type { OxlintConfig } from 'oxlint';

import { baseRules } from './rules/base.ts';
import { vitestRules } from './rules/test.ts';

export const TEST_FILES = ['**/__tests__/**/*.{ts,tsx}', '**/*.{spec,test}.{ts,tsx}'];
export const JS_FILES = ['**/*.{js,jsx,mjs,cjs}'];

export const BASE_PLUGINS: NonNullable<OxlintConfig['plugins']> = [
  'eslint',
  'typescript',
  'unicorn',
  'oxc',
  'import',
  'vitest',
];

export const base: OxlintConfig = {
  plugins: BASE_PLUGINS,
  categories: { correctness: 'error' },
  options: { typeAware: true },
  ignorePatterns: JS_FILES,
  rules: baseRules,
  overrides: [{ files: TEST_FILES, rules: vitestRules }],
};
