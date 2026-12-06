// Docs pages read token metadata from the generated JSON — never from hard-coded lists.
import data from '../../tokens/generated/tokens.json';

export type ThemeValue = { alias: string | null; value: unknown; hex?: string; alpha?: number };
export type Token = {
  cssVar: string;
  type: string;
  tier: 'primitive' | 'semantic' | 'component';
  file: string;
  description: string | null;
  alias?: string | null;
  value?: any;
  hex?: string;
  alpha?: number;
  themes?: Record<string, ThemeValue>;
};

export const THEMES = data.themes as string[];
export const tokens = data.tokens as Record<string, Token>;

/** Tokens whose name starts with `prefix.` (or equals it), in source order. */
export const group = (prefix: string) =>
  Object.entries(tokens)
    .filter(([name]) => name === prefix || name.startsWith(`${prefix}.`))
    .map(([name, token]) => ({ name, ...token }));

export const varOf = (name: string) => `var(${tokens[name]?.cssVar ?? `--gds-${name.replaceAll('.', '-')}`})`;

export const dim = (v: { value: number; unit: string }) => `${v.value}${v.unit}`;
export const ms = (v: { value: number; unit: string }) => `${v.value}${v.unit}`;
