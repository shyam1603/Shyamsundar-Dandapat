import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Must match your GitHub repo name exactly (case-sensitive)
const REPO_NAME = 'Shyamsundar-Dandapat'

// GitHub Actions build uses repo subpath; local dev uses root for easier testing
const base = process.env.GITHUB_ACTIONS ? `/${REPO_NAME}/` : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
