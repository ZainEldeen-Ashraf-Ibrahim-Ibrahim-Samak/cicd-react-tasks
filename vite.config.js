import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the same build work on GitHub Pages (a sub-folder) and on Vercel (the root)
export default defineConfig({ base: './', plugins: [react()] });
