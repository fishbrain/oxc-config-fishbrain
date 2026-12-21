import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { resolvePackage } from '../resolve.ts';

interface Manifest {
  bin?: string | Record<string, string>;
}

export const findBin = (packageName: string, binName = packageName): string => {
  const manifestPath = resolvePackage(`${packageName}/package.json`);
  const { bin } = JSON.parse(readFileSync(manifestPath, 'utf8')) as Manifest;
  const relativePath = typeof bin === 'string' ? bin : bin?.[binName];
  if (relativePath === undefined) {
    throw new Error(`No "${binName}" binary found in ${manifestPath}`);
  }
  return join(dirname(manifestPath), relativePath);
};

export const run = (packageName: string, env: NodeJS.ProcessEnv = {}): void => {
  const result = spawnSync(process.execPath, [findBin(packageName), ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: { ...env, ...process.env },
  });
  process.exitCode = result.status ?? 1;
};
