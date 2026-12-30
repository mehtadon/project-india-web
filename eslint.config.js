import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  {
    files: ["app/frontend/**/*.{js,jsx}"],
    ...js.configs.recommended,
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  { files: ["app/frontend/**/*.{js,jsx}"], ...reactHooks.configs.flat.recommended },
  // ESLint alone doesn't see a component used in JSX as "used".
  { files: ["app/frontend/**/*.jsx"], rules: { "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z]", argsIgnorePattern: "^[A-Z]" }] } },
];
