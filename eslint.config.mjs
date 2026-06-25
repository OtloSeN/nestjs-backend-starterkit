import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import securityPlugin from 'eslint-plugin-security';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      'volumes/**',
      'eslint.config.mjs',
      'lint-staged.config.js',
      'commitlint.config.js'
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  securityPlugin.configs.recommended,
  {
    files: ['**/*.ts'],
    plugins: { import: importPlugin },
    languageOptions: {
      globals: { ...globals.node, ...globals.jest },
      parserOptions: {
        project: 'tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
        sourceType: 'module'
      }
    },
    settings: {
      'import/resolver': {
        typescript: { project: 'tsconfig.json' },
        node: true
      }
    },
    rules: {
      // Overrides on recommended defaults
      'no-cond-assign': ['error', 'always'],
      'no-extra-boolean-cast': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',

      // Project style and safety
      'no-duplicate-imports': 'error',
      'newline-before-return': 'error',
      'no-useless-rename': 'error',
      'no-useless-computed-key': 'error',
      'no-template-curly-in-string': 'error',
      'lines-between-class-members': ['error', 'always'],
      'array-callback-return': 'error',
      'default-param-last': 'error',
      'prefer-exponentiation-operator': 'error',
      'no-constructor-return': 'error',
      'default-case-last': 'error',
      camelcase: ['error', { properties: 'always' }],
      'func-names': ['error', 'always'],
      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'max-nested-callbacks': ['error', 4],
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-new-object': 'error',
      'no-unneeded-ternary': 'error',
      'one-var': ['error', 'never'],
      'no-return-await': 'error',
      'prefer-promise-reject-errors': ['error', { allowEmptyReject: true }],
      'no-param-reassign': ['error', { props: true }],
      'no-proto': 'error',
      'no-script-url': 'error',
      'no-self-compare': 'error',
      'no-sequences': 'error',
      'no-throw-literal': 'error',
      'no-unused-expressions': ['error', { allowTernary: true }],
      'no-useless-call': 'error',
      'block-scoped-var': 'error',
      curly: ['error', 'multi-line'],
      'default-case': 'error',
      'dot-notation': ['error', { allowKeywords: true }],
      eqeqeq: 'error',
      'guard-for-in': 'error',
      'no-alert': 'warn',
      'no-caller': 'error',
      'no-else-return': 'error',
      'no-eq-null': 'error',
      'no-eval': 'error',
      'no-extend-native': 'error',
      'no-extra-bind': 'error',
      'no-implied-eval': 'error',
      'no-iterator': 'error',
      'no-labels': 'error',
      'no-lone-blocks': 'error',
      'no-loop-func': 'error',
      'no-multi-str': 'error',
      'no-new': 'error',
      'no-new-func': 'error',
      'no-new-wrappers': 'error',
      'no-octal-escape': 'error',
      radix: 'error',
      'wrap-iife': ['error', 'outside'],
      yoda: 'error',
      'no-var': 'error',
      'object-shorthand': ['error', 'always'],
      'prefer-arrow-callback': 'error',
      'prefer-const': 'error',
      'prefer-spread': 'error',
      'prefer-template': 'error',
      'no-label-var': 'error',
      'no-undef-init': 'error',

      // Imports
      'import/export': 'error',
      'import/no-mutable-exports': 'error',
      'import/no-duplicates': 'error',
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-webpack-loader-syntax': 'error',
      'import/no-named-default': 'error',
      'import/order': ['error', { groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'] }],

      // Security relaxations
      'security/detect-non-literal-fs-filename': 'off',
      'security/detect-object-injection': 'off'
    }
  },
  {
    files: ['tests/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'security/detect-non-literal-regexp': 'off'
    }
  },
  prettierConfig
);
