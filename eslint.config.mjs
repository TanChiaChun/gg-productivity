// @ts-check
import vitest from '@vitest/eslint-plugin'
import perfectionist from 'eslint-plugin-perfectionist'
import { globalIgnores } from 'eslint/config'

import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  globalIgnores(['git-hooks/']),

  perfectionist.configs['recommended-natural'],

  {
    ...vitest.configs.recommended,
    files: ['**/*.unit.spec.ts'],
  },

  { rules: { '@typescript-eslint/explicit-function-return-type': 'error' } },
)
