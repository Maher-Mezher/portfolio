import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { getFont } from './scripts/get-font.js'
import { inlineCss } from './scripts/inline-css.js'

export default defineConfig({
  devtools: false,   // add this line
  plugins: [react(), { name: 'get-font', config: getFont }, inlineCss()],
})