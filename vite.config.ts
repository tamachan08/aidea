import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { researchMiddleware } from './server/researchServer'
import { claudeMiddleware } from './server/claudeService'
import { enhancedTrendMiddleware } from './server/enhancedTrendAnalyzer'
import { dailyTrendMiddleware } from './server/dailyTrendServer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'api-middleware',
      configureServer(server) {
        server.middlewares.use(researchMiddleware());
        server.middlewares.use(claudeMiddleware());
        server.middlewares.use(enhancedTrendMiddleware());
        server.middlewares.use(dailyTrendMiddleware());
      }
    }
  ],
})
