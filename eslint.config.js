import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const NO_RAW_COLOR = {
  selector: 'Literal[value=/(^|\\s)(bg|text|border|fill|stroke|ring|outline)-\\[#/]',
  message: 'Cor só pelos tokens (bg-bg, text-ink…), nunca hex em classe.',
};

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'figma', 'public'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      'no-console': 'error',
      'no-restricted-syntax': ['error', NO_RAW_COLOR],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  { files: ['*.config.{js,ts}'], languageOptions: { globals: { ...globals.node } } },
  { files: ['server/**/*.mjs'], languageOptions: { globals: { ...globals.node } } },
  prettier,
);
