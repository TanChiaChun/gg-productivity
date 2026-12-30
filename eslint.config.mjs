// @ts-check
import vitest from '@vitest/eslint-plugin'
import perfectionist from 'eslint-plugin-perfectionist'
import playwright from 'eslint-plugin-playwright'
import { globalIgnores } from 'eslint/config'

import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  globalIgnores(['git-hooks/']),

  perfectionist.configs['recommended-natural'],

  {
    ...vitest.configs.recommended,
    files: ['**/*.unit.spec.ts'],
  },

  {
    extends: [playwright.configs['flat/recommended']],
    files: ['tests/e2e/**'],
  },

  { rules: { '@typescript-eslint/explicit-function-return-type': 'error' } },
)
