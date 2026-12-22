import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  devtools: false,   // add this line
  plugins: [react()],
})