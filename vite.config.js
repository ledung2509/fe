import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' để có thể deploy lên bất kỳ thư mục tĩnh nào (GitHub Pages, Netlify...)
export default defineConfig({
  plugins: [react()],
  base: './',
});
