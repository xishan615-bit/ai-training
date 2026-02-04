import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // 允许外部访问
    allowedHosts: true, // 允许所有 Host (Vite 5+)
    cors: true,     // 允许跨域
  }
})
