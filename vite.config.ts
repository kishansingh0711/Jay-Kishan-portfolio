import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Makes /api/leetcode work on `npm run dev` too (on Vercel it is a real serverless function).
 * It runs api/leetcode.js on your own computer, which can reach leetcode.com directly.
 */
function leetcodeDevApi(): Plugin {
  return {
    name: 'leetcode-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        try {
          const mod = await server.ssrLoadModule('/api/leetcode.js')
          const out: any = res
          out.status = (code: number) => {
            res.statusCode = code
            return out
          }
          out.json = (data: unknown) => {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
          }
          await (mod.default as (a: unknown, b: unknown) => Promise<void>)(req, out)
        } catch {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end('{"error":"dev api failed"}')
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), leetcodeDevApi()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['motion/react'],
        },
      },
    },
  },
})
