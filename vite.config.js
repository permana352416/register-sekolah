// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const srcPath = path.resolve(__dirname, './src');

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false
      }
    }
  },
  resolve: {
    alias: {
      '@': srcPath,
      'context': `${srcPath}/context`,
      'components': `${srcPath}/components`,
      'test-utils': `${srcPath}/test-utils`
    }
  },
  define: {
    __APP_ENV__: JSON.stringify(process.env.NODE_ENV)
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    globals: true
  }
});
