import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['qr-code-styling'],
  },
  build: {
    commonjsOptions: {
      include: [/qr-code-styling/, /node_modules/],
    },
  },
});
