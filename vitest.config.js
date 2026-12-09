import { defineConfig } from 'vitest/config'
import { resolve } from 'node:path'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    clearMocks: true,
  },
  resolve: {
    alias: {
      'virtual:blog-index': resolve(process.cwd(), 'src/test/fixtures/blog-index.js'),
    },
  },
})
