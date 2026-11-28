import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  publicDir: 'static',
  build: { assetsInlineLimit: 0, ssrEmitAssets: true, manifest: true },
});
