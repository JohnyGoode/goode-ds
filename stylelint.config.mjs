// Token enforcement for every stylesheet in the repo — built-in Stylelint rules only.
// The rule it encodes: a design value comes from a --gds-* token, never a literal.
// Exception: a file-private custom property (e.g. --docs-sidebar-width) may hold a literal once,
// at the top of the file; declarations then read it through var().

/** Properties whose values are lengths: no unit may be written (0, % and var() still pass). */
const LENGTHS =
  '/^(margin|padding|gap|row-gap|column-gap|inset|top|right|bottom|left|border-radius|border(-(top|right|bottom|left|block|inline)(-start|-end)?)?(-width)?|outline(-width|-offset)?|font-size|line-height|letter-spacing|text-underline-offset|box-shadow)/';

export default {
  overrides: [
    {
      // @font-face descriptors name a font and a weight range by definition — the one place a
      // family name and numeric weights are written. Everything else still reads tokens.
      files: ['styles/fonts.css'],
      rules: { 'declaration-property-value-allowed-list': null },
    },
  ],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color', 'cubic-bezier', 'steps'],
    'declaration-property-unit-allowed-list': [{ [LENGTHS]: ['%'] }, { ignore: ['inside-function'] }],
    'declaration-property-unit-disallowed-list': { '/^(transition|animation)/': ['ms', 's'] },
    'declaration-property-value-allowed-list': {
      // --_* = a component's private hook, itself checked to hold a --gds-* token (capabilities:validate).
      '/^font(-family|-weight)?$/': ['/^var\\(--(gds-|_)/', 'inherit'],
      '/^(transition|animation)$/': ['/var\\(--gds-motion-/', 'none'],
    },
  },
};
