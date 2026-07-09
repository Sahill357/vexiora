import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'html-transform',
      enforce: 'pre',
      transformIndexHtml(html) {
        return html.replace(/%PUBLIC_URL%/g, '')
      },
      transform(code, id) {
        if (id.includes('index.html')) {
          return code.replace(/%PUBLIC_URL%/g, '')
        }
      }
    }
  ],
})
