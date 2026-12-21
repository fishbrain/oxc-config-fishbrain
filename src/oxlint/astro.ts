import type { OxlintConfig } from 'oxlint';

import { base } from './base.ts';

export const astro: OxlintConfig = {
  extends: [base],
  env: { browser: true, node: true },
};
