import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      { test: { include: ['./app/**/*.unit.spec.ts'], name: 'unit' } },
    ],
  },
})
