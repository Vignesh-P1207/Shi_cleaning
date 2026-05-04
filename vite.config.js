import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Shi_cleaning/',
  plugins: [react()],
  server: {
    allowedHosts: ['violently-unosmotic-willette.ngrok-free.dev'],
  },
})
