import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  // Inlined data: fonts would be blocked by the security policy in public/_headers.
  build: { assetsInlineLimit: 0 },
})
