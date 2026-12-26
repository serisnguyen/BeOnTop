import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createAiMiddleware } from './server/ai.mjs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: { port: 3000, strictPort: true, host: '127.0.0.1' },
    preview: { host: '127.0.0.1' },
    plugins: [
      react(),
      {
        name: 'truthshield-local-ai',
        configureServer(server) {
          server.middlewares.use('/api/ai', createAiMiddleware({
            apiKey: process.env.GEMINI_API_KEY || env.GEMINI_API_KEY
          }));
        }
      }
    ]
  };
});
