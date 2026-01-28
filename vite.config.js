import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({plugins: [react(), tailwindcss()],
  server: {port: 20000,open: true, proxy: {'/api': {target: 'http://localhost:5000',changeOrigin: true,secure: true,
rewrite: (path) => path.replace(/^\/api/, '')}}},css: {preprocessorOptions: {css: {additionalData: '@import "./src/styles/global.css";'}}},resolve: {
  alias: {'@': '/src',components: '/src/components',utils: '/src/utils',},
  },
})
