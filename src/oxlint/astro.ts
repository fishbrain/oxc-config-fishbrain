import type { OxlintConfig } from 'oxlint';

import { base, BASE_PLUGINS } from './base.ts';

export const astro: OxlintConfig = {
  extends: [base],
  plugins: BASE_PLUGINS,
  env: { browser: true, node: true },
};
