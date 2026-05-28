import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const logoProxyPlugin = () => ({
  name: 'logo-proxy',
  configureServer(server) {
    server.middlewares.use('/api/logo', async (req, res) => {
      try {
        const response = await fetch(
          'https://www.telekom.com/resource/blob/1002346/0e1bdf9766d7e598b16a008e133d0427/dl-telekom-logo-02-data.jpg'
        );
        const buffer = await response.arrayBuffer();
        res.setHeader('Content-Type', 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.end(Buffer.from(buffer));
      } catch {
        res.statusCode = 500;
        res.end('Failed to fetch logo');
      }
    });
  },
});

export default defineConfig({
  plugins: [react(), logoProxyPlugin()],
  optimizeDeps: {
    include: ['qr-code-styling'],
  },
  build: {
    commonjsOptions: {
      include: [/qr-code-styling/, /node_modules/],
    },
  },
});
