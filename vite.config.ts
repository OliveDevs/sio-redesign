import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base matches the GitHub Pages path: https://olivedevs.github.io/sio-redesign/
export default defineConfig({
  plugins: [react()],
  base: '/sio-redesign/',
})
