import { defineVitestProject } from '@nuxt/test-utils/config'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          environment: 'node',
          include: ['./app/**/*.unit.spec.ts'],
          name: 'unit',
        },
      },
      await defineVitestProject({
        test: {
          environment: 'nuxt',
          include: ['./app/**/*.nuxt.spec.ts'],
          name: 'nuxt',
        },
      }),
    ],
  },
})
