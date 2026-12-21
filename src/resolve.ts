import { fileURLToPath } from 'node:url';

export const resolvePackage = (specifier: string): string =>
  fileURLToPath(import.meta.resolve(specifier));
