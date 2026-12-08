import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run dev`   -> http://localhost:5173, API calls are proxied to the .NET backend on port 5000
// `npm run build` -> writes the finished site into the backend's wwwroot folder
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
  build: {
    outDir: '../backend/AptitudeTest.Api/wwwroot',
    emptyOutDir: true,
  },
});
