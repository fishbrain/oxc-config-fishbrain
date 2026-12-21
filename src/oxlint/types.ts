type Severity = 'off' | 'warn' | 'error';

export type RuleValue = Severity | [Severity, ...unknown[]];

export type Rules = Record<string, RuleValue>;
