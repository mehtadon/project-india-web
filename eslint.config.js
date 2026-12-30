import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

const design = "See docs/design.md.";
// Colour, type, boxes and lines. Layout classes such as text-center or text-balance are fine.
const looks = String.raw`/(^|\s|:)(text-(fg|ink|danger|caution|on-|white|page|subtle|muted|inverse|line|xs|sm|base|lg|\dxl|xl|\[)|type-|bg-|border|rounded|font-|leading-|tracking-|shadow|ring|outline|decoration-|underline|uppercase|italic)/`;

export default [
  {
    files: ["app/frontend/**/*.{js,jsx}"],
    ...js.configs.recommended,
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  { files: ["app/frontend/**/*.{js,jsx}"], ...reactHooks.configs.flat.recommended },
  // ESLint alone doesn't see a component used in JSX as "used".
  { files: ["app/frontend/**/*.jsx"], rules: { "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z]", argsIgnorePattern: "^[A-Z]" }] } },
  // Pages are built from shared components, so that the whole site looks the same.
  {
    files: ["app/frontend/pages/**/*.jsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "JSXOpeningElement[name.name=/^(h[1-6]|p|a|button|input|select|textarea|label|form|fieldset|details|table|dl|img|svg|Link)$/]", message: `Use a shared component instead of this element. ${design}` },
        { selector: `JSXAttribute[name.name='className'] Literal[value=${looks}]`, message: `Pages may only set spacing and layout. ${design}` },
        { selector: `JSXAttribute[name.name='className'] TemplateElement[value.raw=${looks}]`, message: `Pages may only set spacing and layout. ${design}` },
      ],
    },
  },
];
