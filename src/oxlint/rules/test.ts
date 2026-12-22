import testingLibrary from 'eslint-plugin-testing-library';

import type { Rules } from '../types.ts';

export const vitestRules: Rules = {
  'vitest/no-commented-out-tests': 'error',
  'vitest/no-disabled-tests': 'warn',
  'vitest/no-identical-title': 'error',
  'vitest/no-import-node-test': 'error',
  'vitest/no-interpolation-in-snapshots': 'error',
  'vitest/no-mocks-import': 'error',
  'vitest/no-unneeded-async-expect-function': 'error',
  'vitest/prefer-called-exactly-once-with': 'error',
  'vitest/warn-todo': 'warn',
  'typescript/unbound-method': 'off',
};

export const testingLibraryRules = testingLibrary.configs['flat/react'].rules;
