import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom', // Simulate the browser environment
    setupFiles: './src/setupTests.ts', // Optional: Add setup file
  },
})
