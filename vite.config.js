import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/'),
      '@pages': path.resolve(__dirname, './src/pages/'),
      '@components': path.resolve(__dirname, './src/components/'),
      '@styles': path.resolve(__dirname, './src/assets/styles/'),
      '@hooks': path.resolve(__dirname, './src/hooks/'),
      '@services': path.resolve(__dirname, './src/services/'),
      '@data': path.resolve(__dirname, './src/data/'),
      '@context': path.resolve(__dirname, './src/context/'),
      '@constants': path.resolve(__dirname, './src/constants/'),
      '@sections': path.resolve(__dirname, './src/sections/'),
      '@fonts': path.resolve(__dirname, './src/assets/fonts/'),
    },
  },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return;
              if (id.includes('react-dom') || id.includes('react-router') || id.includes('/react/')) {
                return 'vendor-react';
              }
              if (id.includes('gsap') || id.includes('lenis')) {
                return 'vendor-motion';
              }
              if (id.includes('i18next')) {
                return 'vendor-i18n';
              }
              if (id.includes('react-icons')) {
                return 'vendor-icons';
              }
            },
          },
        },
      },
}));
