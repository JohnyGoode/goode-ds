// The index an LLM or agent reads first (https://llmstxt.org). Generated at build time from the
// same sources as the site, so it cannot go stale.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { tokens } from '../lib/tokens';

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`, site).href;
  const repo = 'https://github.com/JohnyGoode/goode-ds/blob/main';
  const components = (await getCollection('components')).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const tiers = Object.values(tokens).reduce<Record<string, number>>((acc, t) => ((acc[t.tier] = (acc[t.tier] ?? 0) + 1), acc), {});

  const text = `# goode-ds

> A personal design system: DTCG tokens (primitive → semantic → component), framework-agnostic component CSS with a machine-readable contract per component, and this docs site. Every CSS custom property is prefixed --gds-. Colour is built around a white watch dial with blue print (canvas = dial white, text = dial ink); body text is Manrope and the accent (headings, figures, overlines, code) IBM Plex Mono (self-hosted, metric-matched fallbacks, optical weights per theme); shape and motion values are still placeholders.

Tokens: ${Object.entries(tiers).map(([tier, n]) => `${n} ${tier}`).join(', ')}. Themes: light, dark (data-theme attribute; OS preference by default).

## Foundations

- [Colors](${abs('foundations/colors/')}): semantic roles per theme, primitive ramps, the contrast gate
- [Typography](${abs('foundations/typography/')}): text styles as composite tokens
- [Spacing & shape](${abs('foundations/spacing/')}): 4px space scale, radius, borders, focus ring
- [Elevation](${abs('foundations/elevation/')}): shadow levels
- [Motion](${abs('foundations/motion/')}): named transitions; reduced motion handled at the token

## Components

${components.map((c) => `- [${c.data.name}](${abs(`components/${c.data.id}/`)}): ${c.data.summary} (v${c.data.version}, ${c.data.status}; contract: ${repo}/components/${c.data.id}/capabilities.json)`).join('\n')}

## Machine-readable

- [tokens.json](${abs('tokens.json')}): every token with its CSS variable, tier, alias and resolved value per theme
- [Capabilities schema](${repo}/components/capabilities.schema.json): the shape of a component contract
- [Agent instructions](${repo}/AGENTS.md): rules for agents working in the repository
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
