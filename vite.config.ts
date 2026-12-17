import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['gsap', 'framer-motion', 'lenis'],
          'ui-vendor': ['lucide-react', 'react-router-dom', 'react-helmet-async']
        }
      }
    }
  }
});
