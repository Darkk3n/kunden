import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
   plugins: [react()],
   resolve: {
      alias: [
         // react-datepicker's "browser" field points at a UMD bundle exporting { __esModule, default };
         // Vite hands that object to React instead of the component ("Element type is invalid"),
         // which blanks every page with a date input. Use the package's ES build instead.
         { find: /^react-datepicker$/, replacement: 'react-datepicker/dist/es/index.js' },
      ],
   },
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
