import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { loadEnv } from 'vite'
import process from 'process'


// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  //loading env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      port: 3000,
      proxy: {
        "/api": {
          target: env.VITE_API_URL || "http://localhost:5000",
          changeOrigin: true, // Add this to handle virtual hosted sites
          secure: false,      // If you are not using SSL
        },
      },
    },
  };
})
