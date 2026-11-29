import { defineConfig } from 'vite'
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
// 仓库名，用于 GitHub Pages 的子路径；自定义域名部署时可传 BASE_PATH=/
const base = process.env.BASE_PATH || '/Island-travel/'

const plansDir = resolve(root, 'plans')
const planPages = readdirSync(plansDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => resolve(plansDir, entry.name, 'index.html'))
  .filter((page) => existsSync(page))

export default defineConfig({
  base,
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    emptyOutDir: true,
    rollupOptions: {
      input: [resolve(root, 'index.html'), ...planPages],
    },
  },
  plugins: [
    {
      name: 'tidy-public-output',
      closeBundle() {
        writeFileSync(resolve(root, 'dist/.nojekyll'), '')
      },
    },
  ],
})
