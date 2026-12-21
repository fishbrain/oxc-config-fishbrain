#!/usr/bin/env node
import { findBin, run } from './run.ts';

run('oxlint', { OXLINT_TSGOLINT_PATH: findBin('tsrs', 'tsrs-lint') });
