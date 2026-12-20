import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Copies the root `assets/` folder into `dist/assets/` after build,
// since the app references images with relative paths like "assets/banner.png".
function copyAssets() {
  return {
    name: 'copy-root-assets',
    closeBundle() {
      const src = fileURLToPath(new URL('./assets', import.meta.url))
      const dest = fileURLToPath(new URL('./dist/assets', import.meta.url))
      if (existsSync(src)) {
        cpSync(src, dest, { recursive: true })
      }
    }
  }
}

export default defineConfig({
  // Relative base so the build works when served from a GitHub Pages
  // project path such as https://<user>.github.io/assignment_6/
  base: '/assignment_6/',
  plugins: [react(), copyAssets()],
  server: {
    port: 3000,
    open: true
  }
})
