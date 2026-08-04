import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Base path:
//   - Local dev & preview inside emergent: '/'
//   - GitHub Pages (project site): '/Portfolio-personal/'
//   Set with env VITE_DEPLOY_TARGET=gh-pages when running deploy.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isGhPages = env.VITE_DEPLOY_TARGET === 'gh-pages'
  return {
    plugins: [react()],
    base: isGhPages ? '/Portfolio-personal/' : '/',
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
      strictPort: true,
      hmr: { clientPort: 443 },
    },
    build: {
      outDir: 'dist',
      minify: 'esbuild',
      target: 'es2015',
      rollupOptions: { output: { manualChunks: undefined } },
    },
  }
})
