import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
   plugins: [react()],
   build: {
      // semantic-ui-css contains selectors lightningcss rejects (e.g. ':after .header'); it ships pre-minified anyway.
      cssMinify: false,
   },
   server: {
      port: 3000,
      strictPort: true,
   },
   preview: {
      port: 3000,
      strictPort: true,
   },
});
