import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Reverse proxy WordPress admin, login, assets, content and REST API from 8080
      '^/(wp-admin|wp-login\\.php|wp-includes|wp-content|wp-json)': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: false,
        secure: false,
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, _req, _res) => {
            proxyReq.setHeader('Host', 'localhost:5173');
            proxyReq.setHeader('X-Forwarded-Host', 'localhost:5173');
            proxyReq.setHeader('X-Forwarded-Proto', 'http');
          });
          proxy.on('proxyRes', (proxyRes, _req, _res) => {
            if (proxyRes.headers['location']) {
              proxyRes.headers['location'] = proxyRes.headers['location'].replace(
                /https?:\/\/(localhost|127\.0\.0\.1):8080/g,
                'http://localhost:5173'
              );
            }
          });
        },
      },
    },
  },
})
