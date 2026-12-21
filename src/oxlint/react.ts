import type { OxlintConfig } from 'oxlint';

import { resolvePackage } from '../resolve.ts';
import { base, TEST_FILES } from './base.ts';
import { reactRules } from './rules/react.ts';
import { testingLibraryRules } from './rules/test.ts';

export const react: OxlintConfig = {
  extends: [base],
  plugins: ['eslint', 'typescript', 'import', 'vitest', 'react', 'jsx-a11y'],
  jsPlugins: [
    { name: 'eslint-react', specifier: resolvePackage('@eslint-react/eslint-plugin') },
    { name: 'testing-library', specifier: resolvePackage('eslint-plugin-testing-library') },
  ],
  env: { browser: true },
  rules: reactRules,
  overrides: [{ files: TEST_FILES, rules: testingLibraryRules }],
};
