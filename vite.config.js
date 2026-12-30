import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths, so dist/ works at a domain root or in an XAMPP subfolder.
export default defineConfig({
  base: './',
  plugins: [react()],
});
