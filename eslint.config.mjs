// @ts-check
import perfectionist from 'eslint-plugin-perfectionist'
import { globalIgnores } from 'eslint/config'

import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  globalIgnores(['git-hooks/']),

  perfectionist.configs['recommended-natural'],
)
