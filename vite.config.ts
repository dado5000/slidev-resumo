import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'decode-space-in-path',
      enforce: 'pre',
      resolveId(source) {
        if (source.includes('%20')) {
          const decoded = decodeURIComponent(source)
          return decoded.startsWith('/@fs/') ? decoded.slice(4) : decoded
        }
      },
    },
  ],
})
