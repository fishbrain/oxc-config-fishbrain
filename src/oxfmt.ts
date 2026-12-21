import type { OxfmtConfig } from 'oxfmt';

export interface FormatOverrides {
  ignorePatterns?: string[];
  internalPattern?: string[];
  tailwindStylesheet?: string;
  astro?: boolean;
}

export const formatConfig = ({
  ignorePatterns = [],
  internalPattern,
  tailwindStylesheet,
  astro = false,
}: FormatOverrides = {}): OxfmtConfig => ({
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 100,
  arrowParens: 'avoid',
  ignorePatterns,
  sortImports: internalPattern ? { internalPattern } : {},
  ...(tailwindStylesheet ? { sortTailwindcss: { stylesheet: tailwindStylesheet } } : {}),
  ...(astro ? { astro: true } : {}),
});
