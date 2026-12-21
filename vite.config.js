import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// base './' so the build works on GitHub Pages (project sub-path) and any static host.
// The 3D viewer is a local copy of open-anatomy-3d-react with a lighter skin and glowing nerves
// (src/vendor/oa3d-react.js). Upstream license: CC BY 4.0 / MIT, see the package.
export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: [
      { find: /^open-anatomy-3d-react$/, replacement: fileURLToPath(new URL('./src/vendor/oa3d-react.js', import.meta.url)) },
    ],
  },
})
