import { defineConfig } from 'vite'
import { getFont } from './scripts/get-font.js'
import { inlineCode } from './scripts/inline-code.js'

export default defineConfig({
  devtools: false,
  plugins: [{ name: 'get-font', config: getFont }, inlineCode()],

  // The code is written for React, but runs on Preact: the same features, 60 KB smaller
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  resolve: {
    alias: [
      { find: /^react\/(jsx-(dev-)?runtime)$/, replacement: 'preact/$1' },
      { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
      { find: /^react(-dom)?$/, replacement: 'preact/compat' },
    ],
  },
})
