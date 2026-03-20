import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Allow importing the existing code from the parent folder.
    // This keeps the move minimal while you get a clean folder split.
    fs: {
      allow: ['..'],
    },
  },
})

