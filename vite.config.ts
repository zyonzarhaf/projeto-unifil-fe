import path from 'path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export const viteConfig = defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: ['./src/ui/main.tsx', './index.html'],
      output: {
        chunkFileNames: 'assets/[hash].js',
        entryFileNames: 'assets/[hash].js',
        assetFileNames: 'assets/[hash].[ext]',
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router'],
          'vendor-mantine-core': ['@mantine/core', '@mantine/hooks'],
          'vendor-mantine-extras': ['@mantine/form', '@mantine/notifications', '@mantine/modals', '@mantine/dates'],
          'vendor-query': ['@tanstack/react-query'],
          'vendor-utils': ['axios', 'dayjs', 'zod'],
        },
      },
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@/ui': path.resolve(import.meta.dirname, './src/ui'),
      '@/features': path.resolve(import.meta.dirname, './src/features'),
      '@/infrastructure': path.resolve(import.meta.dirname, './src/infrastructure'),
      '@/utils': path.resolve(import.meta.dirname, './src/utils'),
      '@/assets': path.resolve(import.meta.dirname, './src/assets'),
    },
  },
});

export default viteConfig;
